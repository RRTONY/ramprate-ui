import { after } from "next/server";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListResourceTemplatesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
  type CallToolRequest,
} from "@modelcontextprotocol/sdk/types.js";
import {
  ADMIN_TOOLS,
  normalizeRepoPath,
  runAdminTool,
  IMAGE_NAME,
} from "@/lib/admin/tools";
import { isPathDenied } from "@/lib/admin/guardrails";
import {
  checkFileMatchesPath,
  MAX_UPLOAD_PAGE_BYTES,
  resolveBinaryInput,
  signUploadGrant,
  type SanityImageGrant,
} from "@/lib/admin/binary-upload";
import { isImageField } from "@/lib/admin/sanity-content";
import {
  buildReview,
  changeHistory,
  confirmChange,
  createChangeSet,
  discardChange,
  getChangeSet,
  isOpen,
  listOpenChangeSets,
  markEdited,
  markWarmed,
  otherPendingText,
  pendingRows,
  pendingOverview,
  publishChange,
  reconcileWithGitHub,
  recordDevices,
  submitForReview,
  undoChange,
  type ChangeSet,
} from "@/lib/admin/change-sets";
import {
  APPLIES_TO_LABELS,
  describeFiles,
  normalizeAppliesTo,
  normalizeChangeKey,
  normalizeConversationUrl,
} from "@/lib/admin/change-describe";
import {
  captureDevices,
  deviceOutcome,
  liveTarget,
  previewTarget,
  warmDevices,
  type Device,
} from "@/lib/admin/device-preview";
import * as gh from "@/lib/admin/github-client";
import { isNetlifyConfigured, listDeploys } from "@/lib/admin/netlify-client";
import { buildMcpToolContext } from "@/lib/admin/mcp-tool-context";
import {
  READ_ONLY_TOOLS,
  canUseTool,
  type McpUser,
} from "@/lib/admin/mcp-auth";
import {
  RULES_GATED_TOOLS,
  RULES_PATH,
  RULES_VERSION_PARAM,
  getProjectGuides,
  getProjectRules,
  listKnowledgeBase,
  rulesVersionError,
  withRulesVersionParam,
} from "@/lib/admin/project-rules";
import {
  PENDING_CHANGES_HTML,
  PENDING_CHANGES_UI_URI,
} from "@/lib/admin/mcp-ui-widgets";

// MIME type the MCP Apps extension (https://mcpui.dev) expects for an
// interactive UI resource. Hosts that don't support MCP Apps simply never
// request this resource and show the tool's plain-text result instead.
const MCP_APP_MIME_TYPE = "text/html;profile=mcp-app";

// get_attachment / create_download are chat-UI-only concepts (a chat
// message's attachments, a file handed back through the chat) that don't
// apply over MCP — an MCP client reads/writes files through its own tools.
const EXCLUDED_FROM_MCP = new Set(["get_attachment", "create_download"]);

const CHAT_TOOLS = ADMIN_TOOLS.filter((t) => !EXCLUDED_FROM_MCP.has(t.name));

const CHANGE_ID_PARAM = "change_id";

const changeIdSchema = (description: string) => ({
  type: "string",
  description,
});

const SESSION_TOOLS = [
  {
    name: "get_project_rules",
    description:
      "CALL THIS FIRST, before anything else in a conversation. Returns RampRate's project rules (AGENTS.md: workflow, plain-language style, coding patterns, code review checklist, testing rules, and the Status Report format every reply must end with), a task guide (which kind of request goes where, what can't be done via this server, what needs a yes), a project structure map (where every page, form and system lives), the list of background notes in docs/ai/, and a rulesVersion. Every tool that changes the site, content, or sends email requires that rulesVersion as its rules_version argument and refuses to run without it. Read the rules fully and follow them for the rest of the conversation.",
    input_schema: { type: "object" as const, properties: {}, required: [] },
  },
  {
    name: "start_change",
    description:
      "Start a new, separate change for ONE request from the person (e.g. 'change the homepage headline'). Returns a change_id. Every edit for this request (github_write_file, github_write_binary_file, github_delete_file, sanity_patch_document, sanity_create_document, sanity_upload_image) must pass this change_id, so each request is kept apart and publishing it never takes any other request live. Start a new change for each new request; keep using the same change_id for follow-up tweaks to the same request. Before calling, look at the site to work out what the person really means. If the request is at all unclear, set needs_confirmation: the card then shows the person 'I understand your request as: ...' with Desktop/Mobile/Both, and every edit is refused until they say yes (confirm_change). Non-technical people often use words like tabs, table, buttons, menu, header, box or section loosely, so treat those as unclear unless the page has exactly one thing they could mean.",
    input_schema: {
      type: "object" as const,
      properties: {
        title: {
          type: "string",
          description:
            "Short plain-English name, e.g. 'New homepage headline'.",
        },
        request: {
          type: "string",
          description: "What the person asked for, in their words.",
        },
        understood_as: {
          type: "string",
          description:
            "One or two plain sentences saying exactly what you will change and where, in the site's real terms, e.g. 'Move the desktop navigation menu from the top of every page to a vertical menu on the right side.'",
        },
        applies_to: {
          type: "string",
          enum: ["both", "desktop", "mobile"],
          description:
            "Where the change should show. Default 'both'. Use 'desktop' or 'mobile' only when the person said so (e.g. 'on mobile', 'on my phone').",
        },
        conversation_url: {
          type: "string",
          description:
            "Optional: a link to this chat (a chatgpt.com or claude.ai share link) if the person gave you one. Shown as 'Open conversation' next to the change. You can't find this yourself; never make one up.",
        },
        needs_confirmation: {
          type: "boolean",
          description:
            "true when the request could mean more than one thing, uses loose words (tabs, table, buttons, menu, header, box, section...), or you had to guess. false only when it names exactly what to change, e.g. a precise wording edit.",
        },
      },
      required: ["title", "request", "understood_as", "needs_confirmation"],
    },
    _meta: { ui: { resourceUri: PENDING_CHANGES_UI_URI } },
  },
  {
    name: "confirm_change",
    description:
      "Record the person's YES to what you understood for a change that is 'Waiting for your OK' (start_change with needs_confirmation). Only call it after the person clearly agreed in the chat (the card's Yes button calls it too). Pass applies_to if they picked desktop or mobile only. Edits for the change are refused until this is done. If they said you got it wrong, don't call this: discard_change and start_change again with the corrected understanding.",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("The change to confirm."),
        applies_to: {
          type: "string",
          enum: ["both", "desktop", "mobile"],
          description:
            "Optional: the person's choice. Default keeps the current one.",
        },
      },
      required: [CHANGE_ID_PARAM],
    },
  },
  {
    name: "request_upload_link",
    description:
      "Get a private link where the person can upload a file straight into this change, for when they attached a file in the chat but you can't pass it to a tool (you only see the picture, never its bytes; Claude never passes attached files to this server). Send EITHER `path` (save the file in the repo, e.g. a picture shown by a page's code) OR `sanity_image` (a picture for a blog post, team member or board advisor: it goes into Sanity, and with attach_to it is placed on that document's draft as soon as it's uploaded, exactly like sanity_upload_image). Give them the link in plain words, e.g. 'Open this link and drop the picture there, then tell me when it's done.' It works for 30 minutes, for this one file. After they say it's done, check the draft (sanity_get_document) and carry on to submit_for_review.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          description:
            "Where to save it in the repo, e.g. public/images/tsi-hero.png. The upload must be the same kind of file as the ending.",
        },
        sanity_image: {
          type: "object",
          description:
            "Instead of path, for a Sanity picture: same fields as sanity_upload_image.",
          properties: {
            filename: {
              type: "string",
              description:
                "e.g. team-jane-doe.jpg (.png .jpg .webp .gif .avif)",
            },
            alt: { type: "string", description: "What the picture shows." },
            caption: { type: "string" },
            attach_to: {
              type: "object",
              properties: {
                documentId: { type: "string" },
                field: { type: "string", enum: ["mainImage", "body", "photo"] },
                afterBlockKey: { type: "string" },
              },
              required: ["documentId", "field"],
            },
          },
          required: ["filename", "alt"],
        },
      },
      required: [],
    },
  },
  {
    name: "submit_for_review",
    description:
      "Call when the edits for a change are finished and checked. Saves a plain-English summary and marks the change 'Ready for review'; only then can it be published. Any later edit to the change sends it back to Draft, so submit again after more edits. Then call list_pending_changes with the same change_id to show the person the review card.",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("The change_id from start_change."),
        summary: {
          type: "string",
          description:
            "1 to 3 plain sentences for a non-technical owner: what changed and where, e.g. 'Changed the homepage headline. No other pages were touched.' No jargon.",
        },
        before_after: {
          type: "array",
          description:
            "For visible wording or image changes made in code: what the visitor saw before and will see after. Content (Sanity) edits get this automatically, don't repeat them.",
          items: {
            type: "object",
            properties: {
              label: {
                type: "string",
                description: "e.g. 'Homepage headline'",
              },
              before: { type: "string" },
              after: { type: "string" },
            },
            required: ["label", "before", "after"],
          },
        },
      },
      required: [CHANGE_ID_PARAM, "summary"],
    },
  },
  {
    name: "list_pending_changes",
    description:
      'Show waiting changes. With a change_id: the full review for that one change: ONE status (state: working, checking, ready, failed, stuck, awaiting_ok, published, discarded) with nextStep telling the person what to do, the checks (Build, Type check, Lint, Phone and laptop preview), what will go live, before and after, preview links, and its review_token. The card shows Preview, Discard and Publish together (greyed out when not allowed) plus Retry when something failed. Without a change_id: every waiting change, each reviewable on its own, plus older waiting work and unrelated Sanity Studio drafts that will NOT be published. Always show the person this review before publishing. In your reply, lead with the state and nextStep in one line and don\'t repeat the card. If state is "checking", call it again in a bit (you have no timer to wait with).',
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("Optional: the change to review."),
      },
      required: [],
    },
    // Hosts that support MCP Apps render this as a review card with
    // Publish and Discard buttons (see mcp-ui-widgets.ts). Others just see
    // the plain-text result.
    _meta: { ui: { resourceUri: PENDING_CHANGES_UI_URI } },
  },
  {
    name: "publish_changes",
    description:
      "Go live with ONE reviewed change: publishes only that change's code and content, nothing else. Needs the change_id and the review_token from list_pending_changes for that change; refuses if anything changed since that review, if the site check isn't passing, or if the change isn't 'Ready for review'. Before calling, show the person exactly what will go live and get a clear yes: 'You are about to publish these changes to the live RampRate website. Are you sure you want to continue?'",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("The change to publish."),
        review_token: {
          type: "string",
          description:
            "The reviewToken from list_pending_changes for this change.",
        },
      },
      required: [CHANGE_ID_PARAM, "review_token"],
    },
  },
  {
    name: "discard_change",
    description:
      "Reject a waiting change completely: its code edits and content drafts are thrown away and nothing goes live. Use when the person doesn't want it. It stays in the change history as Discarded. Also works for older waiting changes listed under olderChanges. Confirm with the person first.",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("The change to discard."),
      },
      required: [CHANGE_ID_PARAM],
    },
  },
  {
    name: "list_change_history",
    description:
      "History of website changes made through this server, newest first: when, who asked, what was changed, a summary, and whether it was published, discarded, or undone. Shown as a card where each published change has a Restore button (it calls undo_change, which prepares an 'Undo' change for review; nothing goes live until that is published). Use canUndo and undo_change to restore the previous version of a published change.",
    input_schema: {
      type: "object" as const,
      properties: {
        limit: {
          type: "number",
          description: "How many (default 20, max 100).",
        },
      },
      required: [],
    },
    _meta: { ui: { resourceUri: PENDING_CHANGES_UI_URI } },
  },
  {
    name: "preview_on_devices",
    description:
      "Show how a change looks on a phone and on a laptop, before (the live site) and after (the preview): real screenshots of the top of the page, side by side in the card. Use after list_pending_changes whenever the change affects layout, images, buttons or anything visual, so the person can check both sizes before publishing. Needs the change's preview to be built (Build check passed). If a screenshot timed out, the card offers Retry, which re-takes only the missing ones (it's usually quick the second time).",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("The change to preview."),
        path: {
          type: "string",
          description:
            "Page address to show, e.g. '/' or '/about'. Defaults to the first page the change affects.",
        },
        devices: {
          type: "array",
          items: { type: "string", enum: ["phone", "laptop"] },
          description:
            "Optional: only these devices (used by Retry). Default both.",
        },
      },
      required: [CHANGE_ID_PARAM],
    },
    _meta: { ui: { resourceUri: PENDING_CHANGES_UI_URI } },
  },
  {
    name: "check_deploy",
    description:
      "Netlify build status, in plain words. With a change_id: that change's preview builds (is the preview ready, still building, or did the build fail and why). Without: the live ramprate.com site's latest builds, e.g. to confirm a publish actually went live or to explain a failed build. Read-only. If a build failed, use the error text to fix the cause in the same change.",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema(
          "Optional: show this change's preview builds instead of the live site.",
        ),
      },
      required: [],
    },
  },
  {
    name: "undo_change",
    description:
      "Restore what the site looked like before a PUBLISHED change (from list_change_history). Creates a new waiting change called 'Undo: ...' that puts the old files and content back; it goes live only after the person reviews and publishes it like any other change. Refuses if the same pages or content were changed again afterwards, so later work isn't wiped out.",
    input_schema: {
      type: "object" as const,
      properties: {
        [CHANGE_ID_PARAM]: changeIdSchema("The published change to undo."),
      },
      required: [CHANGE_ID_PARAM],
    },
  },
];

// Edits must name their change (see start_change); reads may, to see that
// change's version of a file instead of the live one.
const CHANGE_REQUIRED_TOOLS = new Set([
  "request_upload_link",
  "github_write_file",
  "github_write_binary_file",
  "github_delete_file",
  "sanity_patch_document",
  "sanity_create_document",
  "sanity_upload_image",
]);
const CHANGE_ACTION_TOOLS = new Set([
  "confirm_change",
  "submit_for_review",
  "publish_changes",
  "discard_change",
  "undo_change",
]);
const CHANGE_OPTIONAL_TOOLS = new Set([
  "github_read_file",
  "github_list_dir",
  "check_pr_status",
]);

function withChangeIdParam(name: string, schema: ToolSchema): ToolSchema {
  if (CHANGE_REQUIRED_TOOLS.has(name)) {
    return {
      ...schema,
      properties: {
        ...schema.properties,
        [CHANGE_ID_PARAM]: changeIdSchema(
          "The change_id from start_change for the request this edit belongs to.",
        ),
      },
      // A duplicate in "required" makes the schema invalid, and ChatGPT then
      // drops the whole app (2026-10-08).
      required: [
        ...(schema.required ?? []).filter((k) => k !== CHANGE_ID_PARAM),
        CHANGE_ID_PARAM,
      ],
    };
  }
  if (CHANGE_OPTIONAL_TOOLS.has(name)) {
    return {
      ...schema,
      properties: {
        ...schema.properties,
        [CHANGE_ID_PARAM]: changeIdSchema(
          "Optional: read/check this change's version instead of the live site.",
        ),
      },
    };
  }
  return schema;
}

interface ToolSchema {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
}

const MCP_TOOLS = [...CHAT_TOOLS, ...SESSION_TOOLS];

// structuredContent is what MCP Apps hosts (ChatGPT, Claude) hand to a UI
// card; the text block stays for hosts and models that only read text.
function toResult(output: unknown, isError = false) {
  const isObject =
    !!output && typeof output === "object" && !Array.isArray(output);
  return {
    content: [{ type: "text" as const, text: JSON.stringify(output, null, 2) }],
    ...(isObject && !isError
      ? { structuredContent: output as Record<string, unknown> }
      : {}),
    isError,
  };
}

function fromChangeResult<T extends { ok: boolean }>(result: T) {
  return toResult(result, !result.ok);
}

// Tool hints ChatGPT and Claude use to decide when to ask the person to
// confirm before running a tool (read-only tools run straight away; tools
// that change things, delete, or reach outside RampRate get a prompt).
const DESTRUCTIVE_TOOLS = new Set([
  "github_delete_file",
  "delete_clickup_task",
  "publish_changes",
  "discard_change",
]);
const OPEN_WORLD_TOOLS = new Set([
  "send_email",
  "create_report",
  "create_clickup_task",
  "update_clickup_task",
  "delete_clickup_task",
  "publish_changes",
]);

function toolAnnotations(name: string) {
  const readOnly = READ_ONLY_TOOLS.has(name);
  return {
    title: name
      .split("_")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    readOnlyHint: readOnly,
    destructiveHint: !readOnly && DESTRUCTIVE_TOOLS.has(name),
    openWorldHint: OPEN_WORLD_TOOLS.has(name),
  };
}

// ChatGPT-specific extras on top of the MCP Apps standard keys: the legacy
// outputTemplate alias, the short "working / done" status lines shown while
// a tool runs, and widgetAccessible so the card's buttons may call
// list_pending_changes / publish_changes / discard_change.
const CHATGPT_TOOL_META: Record<string, Record<string, unknown>> = {
  start_change: {
    "openai/outputTemplate": PENDING_CHANGES_UI_URI,
    "openai/toolInvocation/invoking": "Starting the change…",
    "openai/toolInvocation/invoked": "Change started",
    "openai/widgetAccessible": true,
  },
  confirm_change: {
    "openai/toolInvocation/invoking": "Saving your OK…",
    "openai/toolInvocation/invoked": "Confirmed",
    "openai/widgetAccessible": true,
  },
  list_change_history: {
    "openai/outputTemplate": PENDING_CHANGES_UI_URI,
    "openai/toolInvocation/invoking": "Loading the change history…",
    "openai/toolInvocation/invoked": "Change history",
    "openai/widgetAccessible": true,
  },
  undo_change: {
    "openai/toolInvocation/invoking": "Preparing the restore…",
    "openai/toolInvocation/invoked": "Restore ready to review",
    "openai/widgetAccessible": true,
  },
  list_pending_changes: {
    "openai/outputTemplate": PENDING_CHANGES_UI_URI,
    "openai/toolInvocation/invoking": "Checking waiting website changes…",
    "openai/toolInvocation/invoked": "Changes ready to review",
    "openai/widgetAccessible": true,
  },
  preview_on_devices: {
    "openai/outputTemplate": PENDING_CHANGES_UI_URI,
    "openai/toolInvocation/invoking": "Taking phone and laptop screenshots…",
    "openai/toolInvocation/invoked": "Screenshots ready",
    "openai/widgetAccessible": true,
  },
  publish_changes: {
    "openai/toolInvocation/invoking": "Publishing to the live site…",
    "openai/toolInvocation/invoked": "Publish finished",
    "openai/widgetAccessible": true,
  },
  discard_change: {
    "openai/toolInvocation/invoking": "Discarding the change…",
    "openai/toolInvocation/invoked": "Change discarded",
    "openai/widgetAccessible": true,
  },
  github_write_binary_file: {
    "openai/fileParams": ["file"],
    "openai/toolInvocation/invoking": "Saving the file…",
    "openai/toolInvocation/invoked": "File saved",
  },
  sanity_upload_image: {
    "openai/fileParams": ["file"],
    "openai/toolInvocation/invoking": "Uploading the picture…",
    "openai/toolInvocation/invoked": "Picture uploaded",
  },
  get_project_rules: {
    "openai/toolInvocation/invoking": "Loading RampRate's rules…",
    "openai/toolInvocation/invoked": "Rules loaded",
  },
};

async function listPendingChanges(changeKey: string | null) {
  const open = await reconcileWithGitHub(await listOpenChangeSets());
  const overview = await pendingOverview(open);
  const target = changeKey
    ? await getChangeSet(changeKey)
    : open.length === 1 && overview.olderChanges.length === 0
      ? open[0]
      : null;

  if (changeKey && !target) {
    return {
      view: "list" as const,
      error: `No change found with id ${changeKey}.`,
      ...overview,
    };
  }
  if (!target) return { view: "list" as const, ...overview };

  const others =
    open.filter((c) => c.key !== target.key).length +
    overview.olderChanges.length;
  const review = await buildReview(target, others);
  scheduleWarmUp(target, review);
  return {
    view: "detail" as const,
    ...review,
    otherWaiting: overview.changes.filter((c) => c.changeId !== target.key),
    olderChanges: overview.olderChanges,
    unrelatedDrafts: overview.unrelatedDrafts,
  };
}

// Once a change's preview has built, ask Google for its screenshots in the
// background (after this reply is sent), once per version of the code, so
// preview_on_devices is quick when the person asks. Never blocks or fails
// the review.
function scheduleWarmUp(
  change: ChangeSet,
  review: Awaited<ReturnType<typeof buildReview>>,
) {
  const build = review.checks.find((c) => c.key === "build");
  if (
    build?.state !== "passed" ||
    !review.headSha ||
    change.warmedSha === review.headSha
  ) {
    return;
  }
  const path = defaultPreviewPath(change);
  const url = previewTarget(review.previewUrl, path);
  if (!url) return;
  const headSha = review.headSha;
  try {
    after(async () => {
      await markWarmed(change.key, headSha).catch(() => {});
      await warmDevices(url, liveTarget(path)).catch(() => {});
    });
  } catch {
    // Outside a request (tests): skip the warm-up.
  }
}

function defaultPreviewPath(change: ChangeSet): string {
  return (
    describeFiles((change.files ?? []).map((f) => f.path)).find((a) => a.route)
      ?.route ?? "/"
  );
}

async function rulesVersionOrNull(): Promise<string | null> {
  return getProjectRules()
    .then((r) => r.version)
    .catch(() => null);
}

// Sent to every connecting client during the MCP handshake and meant to act
// like a system-prompt hint (per the MCP spec). The real rules live in one
// place, AGENTS.md on the default branch, served by get_project_rules - not
// duplicated here, so they can't drift. Some clients ignore these
// instructions, which is why the write tools are also hard-gated on
// rules_version (see project-rules.ts).
const ADMIN_SERVER_INSTRUCTIONS = `This server lets you edit the RampRate marketing site's code and Sanity content.

STEP 1, EVERY CONVERSATION: call get_project_rules before anything else, read the rules it
returns in full, and follow them for the rest of the conversation. They override your defaults.
Every tool that changes the site, its content, or sends email requires the rulesVersion it
returns as the rules_version argument, and refuses to run without it.

STEP 2, EVERY REQUEST: one request = one change. Call start_change, pass its change_id on
every edit, then submit_for_review with a plain summary, then list_pending_changes with that
change_id to show the review card. The person then publishes or discards THAT change only.

The rules cover, among other things:
- Plain, short, jargon-free replies (the day-to-day user is non-technical), no em dashes.
- This site's design system and coding patterns (Tailwind tokens, oklch colors, next/image,
  server components, per-section fixed backgrounds rather than a light/dark toggle).
- A code review checklist and testing steps to run before calling anything done
  (check_code_quality on changed files, then check_pr_status and the preview link).
- Confirming with the person before publish_changes or anything outward-facing.
- Ending every reply that did work with the Status Report format in section 7 of the rules.

Background notes for each feature are in docs/ai/ (listed by get_project_rules). Read the
relevant one with github_read_file before changing that feature.`;

// One fresh Server per request (see api/mcp/route.ts) — cheap to construct,
// and keeps this stateless like everything else the admin tools touch.
// Commit messages on the admin branch carry who asked for the change, so
// git history shows which team member did what (every commit is otherwise
// authored by the one GitHub token).
const ATTRIBUTED_MESSAGE_TOOLS = new Set([
  "github_write_file",
  "github_write_binary_file",
  "github_delete_file",
]);

// Checks request_upload_link's sanity_image up front, so a link is never
// handed out for an upload that would be refused. null = not a Sanity upload.
function readSanityImageGrant(raw: unknown): SanityImageGrant | string | null {
  if (raw === undefined || raw === null) return null;
  const v = raw as Record<string, unknown>;
  const filename = String(v.filename ?? "").trim();
  const alt = String(v.alt ?? "").trim();
  if (!IMAGE_NAME.test(filename)) {
    return "sanity_image.filename must end in .png, .jpg, .jpeg, .webp, .gif or .avif.";
  }
  if (!alt)
    return "sanity_image.alt is required: describe what the picture shows.";
  const grant: SanityImageGrant = { filename, alt };
  const caption = String(v.caption ?? "").trim();
  if (caption) grant.caption = caption;
  const a = v.attach_to as Record<string, unknown> | undefined;
  if (a) {
    const field = String(a.field ?? "");
    if (!isImageField(field)) {
      return 'sanity_image.attach_to.field must be "mainImage", "body" or "photo".';
    }
    grant.attach_to = { documentId: String(a.documentId ?? ""), field };
    if (a.afterBlockKey)
      grant.attach_to.afterBlockKey = String(a.afterBlockKey);
  }
  return grant;
}

export function createAdminMcpServer(
  user: McpUser,
  origin = "https://ramprate.com",
): Server {
  const server = new Server(
    { name: "ramprate-admin", version: "1.0.0" },
    {
      capabilities: { tools: {}, resources: {} },
      instructions: ADMIN_SERVER_INSTRUCTIONS,
    },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: MCP_TOOLS.filter((t) => canUseTool(user.role, t.name)).map((t) => ({
      name: t.name,
      description: RULES_GATED_TOOLS.has(t.name)
        ? `${t.description} Requires ${RULES_VERSION_PARAM} from get_project_rules.`
        : t.description,
      inputSchema: (() => {
        const schema = withChangeIdParam(t.name, t.input_schema as ToolSchema);
        return RULES_GATED_TOOLS.has(t.name)
          ? withRulesVersionParam(schema)
          : schema;
      })(),
      annotations: toolAnnotations(t.name),
      ...("_meta" in t || CHATGPT_TOOL_META[t.name]
        ? {
            _meta: {
              ...("_meta" in t ? t._meta : {}),
              ...CHATGPT_TOOL_META[t.name],
            },
          }
        : {}),
    })),
  }));

  server.setRequestHandler(ListResourcesRequestSchema, async () => ({
    resources: [
      {
        uri: PENDING_CHANGES_UI_URI,
        name: "Pending changes",
        mimeType: MCP_APP_MIME_TYPE,
      },
    ],
  }));

  // Declaring the resources capability means clients may also ask for
  // templates; answering "method not found" there made some clients abort
  // setup. There are none, so say so.
  server.setRequestHandler(ListResourceTemplatesRequestSchema, async () => ({
    resourceTemplates: [],
  }));

  server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    if (request.params.uri !== PENDING_CHANGES_UI_URI) {
      throw new Error(`Unknown resource "${request.params.uri}"`);
    }
    return {
      contents: [
        {
          uri: PENDING_CHANGES_UI_URI,
          mimeType: MCP_APP_MIME_TYPE,
          text: PENDING_CHANGES_HTML,
          _meta: {
            ui: {
              prefersBorder: true,
              csp: { resourceDomains: ["https://esm.sh"] },
            },
            "openai/widgetDescription":
              "Review card for one website change: what will go live, before and after, the site check, preview links, phone and laptop screenshots, and Publish or Discard buttons with a confirm step.",
            "openai/widgetPrefersBorder": true,
          },
        },
      ],
    };
  });

  const handleCall = async (request: CallToolRequest) => {
    const { name, arguments: rawArgs } = request.params;
    const { [RULES_VERSION_PARAM]: rulesVersion, ...input } = (rawArgs ??
      {}) as Record<string, unknown>;

    console.log(
      `[mcp] ${user.name}${user.email ? ` <${user.email}>` : ""} (${user.role}) called ${name}`,
    );
    if (!canUseTool(user.role, name)) {
      return toResult(
        {
          error: `${user.name}'s access level (${user.role}) doesn't allow ${name}. Ask the webmaster if you need it.`,
        },
        true,
      );
    }
    if (
      ATTRIBUTED_MESSAGE_TOOLS.has(name) &&
      typeof input.message === "string" &&
      user.name
    ) {
      input.message = `${input.message} [by ${user.name}]`;
    }

    if (name === "get_project_rules") {
      const [rules, guides, knowledgeBase] = await Promise.all([
        getProjectRules(),
        getProjectGuides(),
        listKnowledgeBase().catch(() => []),
      ]);
      return toResult({
        rulesVersion: rules.version,
        you: {
          name: user.name,
          role: user.role,
          note:
            user.role === "read"
              ? "Look-only access: you can read, check and report, not change anything."
              : user.role === "edit"
                ? "You can prepare changes (they wait as pending), but a team member with write access must publish them. You can't send email or delete."
                : "Full access, including publishing.",
        },
        howToUse: `Follow every rule below for the rest of this conversation. One request = one change: start_change, pass its change_id on every edit, submit_for_review with a plain summary, then list_pending_changes with that change_id so the person sees exactly what will go live and can Publish or Discard it. For each request, first use taskGuide to decide what kind of task it is, where it lives (most page text is in code, not Sanity) and whether it needs a yes, and projectStructure to find the files. Pass "${rules.version}" as ${RULES_VERSION_PARAM} on every tool that changes something. End every reply that did work with the Status Report from section 7. Before touching a feature, read its note from knowledgeBase with github_read_file.`,
        rules: rules.content,
        taskGuide: guides.taskGuide,
        projectStructure: guides.projectStructure,
        knowledgeBase,
      });
    }

    if (RULES_GATED_TOOLS.has(name)) {
      let current: string;
      try {
        current = (await getProjectRules()).version;
      } catch (err) {
        return toResult(
          {
            error: `Could not load ${RULES_PATH} to check the rules version, so this change was not made: ${String(err)}`,
          },
          true,
        );
      }
      const blocked = rulesVersionError(rulesVersion, current);
      if (blocked) return toResult({ error: blocked }, true);
    }

    const rawChangeId = input[CHANGE_ID_PARAM];
    delete input[CHANGE_ID_PARAM];
    const changeKey =
      rawChangeId === undefined || rawChangeId === ""
        ? null
        : normalizeChangeKey(rawChangeId);
    if (rawChangeId !== undefined && rawChangeId !== "" && !changeKey) {
      return toResult(
        {
          error: `"${String(rawChangeId)}" isn't a valid change_id. Use the one start_change returned.`,
        },
        true,
      );
    }

    if (name === "start_change") {
      const title = String(input.title ?? "").trim();
      const request = String(input.request ?? "").trim();
      const understoodAs = String(input.understood_as ?? "").trim();
      if (!title || !request || !understoodAs) {
        return toResult(
          {
            error:
              "A title, the person's request, and understood_as (what you will change, in plain words) are all required.",
          },
          true,
        );
      }
      const appliesTo = normalizeAppliesTo(input.applies_to);
      const needsConfirmation = input.needs_confirmation === true;
      const change = await createChangeSet({
        title,
        request,
        user,
        understoodAs,
        appliesTo,
        needsConfirmation,
        conversationUrl: normalizeConversationUrl(input.conversation_url),
      });
      return {
        ...toResult({
          view: "confirm",
          change_id: change.key,
          changeId: change.key,
          title: change.title,
          request: change.request,
          understoodAs,
          appliesTo,
          appliesToLabel: APPLIES_TO_LABELS[appliesTo],
          needsConfirmation,
          state: needsConfirmation ? "awaiting_ok" : "working",
          stateLabel: needsConfirmation ? "Waiting for your OK" : "Working",
          nextStep: needsConfirmation
            ? "Check what the AI understood. Say yes to let it start, or tell it what you meant."
            : "The AI is making this change. Nothing to do yet.",
          next: needsConfirmation
            ? `STOP: show the person exactly this and wait for their answer: "I understand your request as: ${understoodAs} (Applies to: ${APPLIES_TO_LABELS[appliesTo]}). Is that right?" Edits are refused until they say yes and you call confirm_change (or they press Yes in the card). If they meant something else, discard_change and start_change again.`
            : `Pass change_id "${change.key}" on every edit for this request. When done, call submit_for_review, then list_pending_changes with this change_id.`,
          youCanDiscard: canUseTool(user.role, "discard_change"),
          youCanPublish: canUseTool(user.role, "publish_changes"),
        }),
        _meta: { rulesVersion: await rulesVersionOrNull() },
      };
    }

    if (name === "preview_on_devices") {
      if (!changeKey) {
        return toResult(
          { error: "Say which change: pass its change_id." },
          true,
        );
      }
      const target = await getChangeSet(changeKey);
      if (!target) {
        return toResult(
          { error: `No change found with id ${changeKey}.` },
          true,
        );
      }
      if (!target.prNumber || !isOpen(target)) {
        return toResult(
          {
            error: target.prNumber
              ? "This change is no longer waiting, so its preview is gone. Look at the live site instead."
              : "This change has no code edits, so there is no preview site to show. Content edits appear on the live site once published.",
          },
          true,
        );
      }
      const [{ previewUrl }, headSha] = await Promise.all([
        gh.getPRChecksDetail(target.prNumber),
        gh.getPRHeadSha(target.prNumber),
      ]);
      const path = input.path ?? defaultPreviewPath(target);
      const url = previewTarget(previewUrl, path);
      if (!url) {
        return toResult(
          {
            error: previewUrl
              ? "That page address isn't valid. Use something like '/' or '/about'."
              : "The preview isn't built yet. Check list_pending_changes until the site check passes, then try again.",
          },
          true,
        );
      }
      const wanted: Device[] = Array.isArray(input.devices)
        ? (["phone", "laptop"] as const).filter((d) =>
            (input.devices as unknown[]).includes(d),
          )
        : ["phone", "laptop"];
      const devices: Device[] = wanted.length ? wanted : ["phone", "laptop"];
      const shots = await captureDevices(url, liveTarget(path), devices);
      // Any picture that ran out of time is taken again in the background
      // (after this reply), so Google has it cached and Retry is quick.
      if (shots.some((s) => s.timedOut)) {
        try {
          after(() => warmDevices(url, liveTarget(path)).catch(() => {}));
        } catch {
          // Outside a request (tests): skip.
        }
      }

      // Keep the earlier result for a device that wasn't re-taken.
      const prev =
        target.devices && target.devices.headSha === headSha
          ? target.devices
          : null;
      const outcome = (d: Device) =>
        devices.includes(d) ? deviceOutcome(shots, d) : (prev?.[d] ?? "failed");
      if (headSha) {
        await recordDevices(target.key, {
          headSha,
          phone: outcome("phone"),
          laptop: outcome("laptop"),
        }).catch(() => {});
      }
      const missing = (["phone", "laptop"] as const).filter(
        (d) => outcome(d) !== "ok",
      );
      // Retry covers any picture that didn't load this time, Before too.
      const retry = devices.filter((d) =>
        shots.some((x) => x.device === d && !x.image),
      );
      // The pictures go only to the card (_meta), not into the model's
      // context, where they would cost tokens and add nothing.
      return {
        ...toResult({
          view: "devices",
          changeId: target.key,
          title: target.title,
          page: new URL(url).pathname,
          url,
          retaken: devices,
          shots: shots.map((s) => ({
            device: s.device,
            version: s.version,
            ok: !!s.image,
            ...(s.error ? { error: s.error } : {}),
          })),
          missing,
          retry,
          youCanDiscard: canUseTool(user.role, "discard_change"),
          note: retry.length
            ? `Some ${retry.join(" and ")} screenshots didn't load. The card offers Retry, which re-takes only those.`
            : "Before (live site) and after (this change) are shown for phone and laptop in the card.",
        }),
        _meta: { shots, rulesVersion: await rulesVersionOrNull() },
      };
    }

    if (name === "check_deploy") {
      if (!isNetlifyConfigured()) {
        return toResult(
          {
            error:
              "Netlify access isn't set up on the server (NETLIFY_AUTH_TOKEN). Ask the webmaster.",
          },
          true,
        );
      }
      let branch: string | undefined;
      if (changeKey) {
        const target = await getChangeSet(changeKey);
        branch = target?.branch ?? undefined;
        if (!branch) {
          return toResult({
            deploys: [],
            note: target
              ? "This change has no code edits, so there is no preview build. Content-only changes go live when published."
              : `No change found with id ${changeKey}.`,
          });
        }
      }
      try {
        const deploys = await listDeploys(
          branch ? { branch, limit: 3 } : { production: true, limit: 3 },
        );
        return toResult({
          site: branch
            ? `Preview of change ${changeKey}`
            : "Live site (ramprate.com)",
          deploys,
        });
      } catch (err) {
        return toResult(
          {
            error: err instanceof Error ? err.message : "Netlify check failed",
          },
          true,
        );
      }
    }

    if (name === "list_change_history") {
      const limit = Number(input.limit ?? 20);
      return {
        ...toResult({
          view: "history",
          history: await changeHistory(Number.isFinite(limit) ? limit : 20),
          youCanRestore: canUseTool(user.role, "undo_change"),
        }),
        _meta: { rulesVersion: await rulesVersionOrNull() },
      };
    }

    if (name === "list_pending_changes") {
      const pending = await listPendingChanges(changeKey);
      // rulesVersion goes in the result's _meta, which hosts pass to the UI
      // card but not to the model - so the model still has to call
      // get_project_rules itself before it can publish or discard.
      const rulesVersion = await rulesVersionOrNull();
      return {
        ...toResult({
          ...pending,
          youCanPublish: canUseTool(user.role, "publish_changes"),
          youCanDiscard: canUseTool(user.role, "discard_change"),
          you: { name: user.name, role: user.role },
        }),
        _meta: { rulesVersion },
      };
    }

    if (
      (CHANGE_REQUIRED_TOOLS.has(name) || CHANGE_ACTION_TOOLS.has(name)) &&
      !changeKey
    ) {
      return toResult(
        {
          error:
            name === "publish_changes" ||
            name === "discard_change" ||
            name === "undo_change"
              ? "Say which change: pass its change_id (see list_pending_changes or list_change_history)."
              : "Every edit must belong to a change. Call start_change for this request first and pass its change_id.",
        },
        true,
      );
    }

    if (name === "confirm_change") {
      const result = await confirmChange(changeKey!, input.applies_to);
      return fromChangeResult(
        result.ok
          ? {
              ...result,
              appliesToLabel: APPLIES_TO_LABELS[result.appliesTo],
              next: `Confirmed. Now make the change, passing change_id "${result.changeId}" on every edit, then submit_for_review.`,
            }
          : result,
      );
    }
    if (name === "publish_changes") {
      return fromChangeResult(
        await publishChange(changeKey!, String(input.review_token ?? ""), user),
      );
    }
    if (name === "discard_change") {
      return fromChangeResult(await discardChange(changeKey!, user));
    }
    if (name === "undo_change") {
      const result = await undoChange(changeKey!, user);
      return fromChangeResult(
        result.ok
          ? {
              ...result,
              next: `Created "${result.title}". Show it with list_pending_changes and change_id "${result.changeId}"; it goes live only if the person publishes it.`,
            }
          : result,
      );
    }

    let change: ChangeSet | null = null;
    if (changeKey) {
      change = await getChangeSet(changeKey);
      if (!change) {
        return toResult(
          {
            error: `No change found with id ${changeKey}. Call start_change for a new request.`,
          },
          true,
        );
      }
    }

    if (name === "request_upload_link") {
      const sanity = readSanityImageGrant(input.sanity_image);
      if (typeof sanity === "string") return toResult({ error: sanity }, true);
      const path = sanity
        ? `sanity:${sanity.filename}`
        : normalizeRepoPath(input.path);
      if (!sanity && (!path || isPathDenied(path))) {
        return toResult(
          {
            error: path
              ? `${path} can't be changed from here.`
              : "Say where to save the file (path).",
          },
          true,
        );
      }
      if (change!.status === "awaiting_confirmation" || !isOpen(change!)) {
        return toResult(
          {
            error:
              change!.status === "awaiting_confirmation"
                ? "The person hasn't confirmed this change yet. Get their yes (confirm_change) first."
                : `Change ${change!.key} is already ${change!.status.replace(/_/g, " ")}. Call start_change for a new request.`,
          },
          true,
        );
      }
      const { token, expiresAt } = signUploadGrant(
        change!.key,
        path,
        user,
        sanity ?? undefined,
      );
      return toResult({
        ok: true,
        uploadUrl: `${origin}/api/mcp/upload?t=${encodeURIComponent(token)}`,
        path,
        expiresAt,
        maxSizeMb: MAX_UPLOAD_PAGE_BYTES / 1024 / 1024,
        next: sanity
          ? "Give the person this link in plain words and ask them to tell you when the upload is done. The picture goes into Sanity" +
            (sanity.attach_to
              ? ` and onto the draft of ${sanity.attach_to.documentId} (${sanity.attach_to.field}); then check it with sanity_get_document and carry on.`
              : "; then find it with sanity_query on sanity.imageAsset by originalFilename and place it with sanity_patch_document.")
          : "Give the person this link in plain words and ask them to tell you when the upload is done. Then check it with github_list_dir (with this change_id) and carry on.",
      });
    }

    if (name === "submit_for_review") {
      const summary = String(input.summary ?? "").trim();
      if (!summary) {
        return toResult(
          { error: "A plain-English summary is required." },
          true,
        );
      }
      const beforeAfter = Array.isArray(input.before_after)
        ? (input.before_after as Array<Record<string, unknown>>)
            .filter((b) => b && typeof b === "object")
            .map((b) => ({
              label: String(b.label ?? ""),
              before: String(b.before ?? ""),
              after: String(b.after ?? ""),
            }))
        : [];
      const result = await submitForReview(change!, summary, beforeAfter);
      return fromChangeResult(
        result.ok
          ? {
              ...result,
              next: `Now call list_pending_changes with change_id "${change!.key}" to show the person the review.`,
            }
          : result,
      );
    }

    if (!CHAT_TOOLS.some((t) => t.name === name)) {
      return toResult({ error: `Unknown tool "${name}"` }, true);
    }

    if (CHANGE_REQUIRED_TOOLS.has(name)) {
      if (change!.status === "awaiting_confirmation") {
        return toResult(
          {
            error: `The person hasn't confirmed what you understood yet ("${change!.understoodAs ?? change!.title}"). Ask them, wait for a clear yes, then call confirm_change. If they meant something else, discard_change and start_change again.`,
          },
          true,
        );
      }
      if (!isOpen(change!)) {
        return toResult(
          {
            error: `Change ${change!.key} is already ${change!.status.replace(/_/g, " ")}. Call start_change for a new request.`,
          },
          true,
        );
      }
      if (name === "github_write_binary_file") {
        // Check (and download) the file before touching the change, so a
        // bad file never creates a branch or marks the change edited.
        const file = await resolveBinaryInput(input);
        const path = normalizeRepoPath(input.path);
        const problem = file.ok
          ? path && checkFileMatchesPath(path, file.bytes)
          : file.error;
        if (!file.ok || problem) return toResult({ error: problem }, true);
        delete input.file;
        delete input.source_url;
        input.base64Content = file.bytes.toString("base64");
      }
      if (name === "sanity_upload_image") {
        // Same up-front check: a bad picture never claims a post for this
        // change or leaves anything in Sanity.
        const file = await resolveBinaryInput(input);
        const filename = String(input.filename ?? "");
        const problem = file.ok
          ? checkFileMatchesPath(filename, file.bytes)
          : file.error;
        if (!file.ok || problem) return toResult({ error: problem }, true);
        delete input.file;
        delete input.source_url;
        input.base64Content = file.bytes.toString("base64");
      }
      await markEdited(change!);
    }

    const { ctx, auditLog, finalize } = await buildMcpToolContext(change);
    const result = await runAdminTool(name, input, ctx);
    const session = await finalize();

    // Only append session/audit info when THIS call actually did something
    // (ensureWriteBranch/log calls push into auditLog) — not just because a
    // branch happens to already be open from an earlier call, which is true
    // for most calls once any change is pending. Also: never name this field
    // "log" — get_check_log_excerpt's own output already has a `log` string,
    // and spreading a same-named field after it silently clobbers it (this
    // is exactly the bug that shipped: get_check_log_excerpt started
    // returning `log: []` instead of the real log text, on any call made
    // while a PR was open).
    const isPlainObject =
      result.output &&
      typeof result.output === "object" &&
      !Array.isArray(result.output);
    const output =
      isPlainObject && auditLog.length > 0
        ? { ...(result.output as object), ...session, mcpAuditLog: auditLog }
        : result.output;

    return toResult(output, result.isError);
  };

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const result = await handleCall(request);
    if (!OTHER_PENDING_TOOLS.has(request.params.name)) return result;
    return withOtherPending(
      result,
      request.params.arguments?.[CHANGE_ID_PARAM] as string | undefined,
    );
  });

  return server;
}

// Team feedback 2026-10-08: every change-related answer carries the other
// waiting changes ("Other Pending Changes"), for the card and for the AI to
// end its reply with, so an old change is never forgotten.
const OTHER_PENDING_TOOLS = new Set([
  "start_change",
  "confirm_change",
  "submit_for_review",
  "list_pending_changes",
  "publish_changes",
  "discard_change",
  "undo_change",
]);

async function withOtherPending<
  T extends {
    content: Array<{ type: "text"; text: string }>;
    structuredContent?: Record<string, unknown>;
    isError?: boolean;
  },
>(result: T, requestedKey: string | undefined): Promise<T> {
  const sc = result.structuredContent;
  if (result.isError || !sc) return result;
  const exclude =
    sc.view === "list"
      ? null
      : typeof sc.changeId === "string"
        ? sc.changeId
        : (normalizeChangeKey(requestedKey) ?? null);
  // Never fails the answer it is attached to.
  const rows = await listOpenChangeSets()
    .then((open) => pendingRows(open, exclude))
    .catch(() => null);
  const extra = {
    otherPending: rows,
    otherPendingNote: `End your reply with a section titled "Other Pending Changes" listing these in plain words (what it is, when it was asked, status), or "No other pending changes." if there are none. Each can be previewed, published or discarded on its own; publishing one never publishes another.\n${otherPendingText(rows)}`,
  };
  const merged = { ...sc, ...extra };
  return {
    ...result,
    structuredContent: merged,
    content: [{ type: "text", text: JSON.stringify(merged, null, 2) }],
  };
}
