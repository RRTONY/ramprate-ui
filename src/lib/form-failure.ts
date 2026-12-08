import { sendSlackMessage } from "@/lib/admin/slack-client";

const WEBMASTER_CHANNEL = "C08BWDAL1MX";
const CHIT = "<@U0ARFNDRMDJ>";

/**
 * Called when a form could not be saved. Always logs `[form-failure]`; also
 * alerts #webmaster when SLACK_BOT_TOKEN is set. Never posts in tests and
 * never throws, so reporting can't turn into a second failure.
 */
/** Keeps script text short and free of Slack markup, newlines and angle brackets. */
export function cleanDetail(detail: string): string {
  return String(detail).replace(/[<>\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
}

export async function reportFormFailure(
  form: string,
  detail: string,
): Promise<void> {
  detail = cleanDetail(detail);
  console.error(`[form-failure] ${form}: ${detail}`);
  if (process.env.NODE_ENV === "test" || process.env.VITEST) return;
  try {
    await sendSlackMessage({
      channel: WEBMASTER_CHANNEL,
      text: `${CHIT} Form save FAILED on ramprate.com (${form}): ${detail}. The visitor saw an error; their answers may not be in the sheet.`,
    });
  } catch (e) {
    console.error(
      `[form-failure] Slack alert for ${form} not sent: ${e instanceof Error ? e.message : String(e)}`,
    );
  }
}

/** Reads an Apps Script reply. Failure = non-2xx, HTML error page, or {ok:false}. */
export async function readScriptResult(
  res: Response | null,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!res) return { ok: false, error: "script unreachable" };
  if (!res.ok) return { ok: false, error: `script returned HTTP ${res.status}` };
  const text = await res.text().catch(() => "");
  const trimmed = text.trim();
  if (trimmed.startsWith("<")) {
    return { ok: false, error: "script returned an HTML error page" };
  }
  if (!trimmed) return { ok: true };
  try {
    const data = JSON.parse(trimmed);
    if (data && (data.ok === false || data.success === false)) {
      return {
        ok: false,
        error: typeof data.error === "string" ? data.error : "script said ok:false",
      };
    }
  } catch {
    // plain-text success body: accept
  }
  return { ok: true };
}
