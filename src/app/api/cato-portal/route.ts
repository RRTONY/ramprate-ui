import { NextResponse } from "next/server";
import { writeClient } from "@/lib/sanity/write-client";
import {
  PORTAL_HEADERS,
  normalizeName,
  passwordOk,
  passwordRequired,
} from "@/lib/cato-portal";

export const dynamic = "force-dynamic";

const KINDS = new Set(["response", "entry", "meeting"]);
const MAX_VALUE = 30000;

const QUERY = `*[_type == "catoPortalItem"] | order(at asc) {
  _id, kind, key, thread, label, value, author, at
}`;

export async function GET(req: Request) {
  if (!passwordOk(req.headers.get("x-portal-password"))) {
    return NextResponse.json(
      { error: "Password needed. Please Slack Alex for credentials." },
      { status: 401, headers: PORTAL_HEADERS },
    );
  }
  try {
    const items = await writeClient.fetch(QUERY);
    return NextResponse.json(
      { items, passwordRequired: passwordRequired() },
      { headers: PORTAL_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not load saved edits." },
      { status: 500, headers: PORTAL_HEADERS },
    );
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Bad request" },
      { status: 400, headers: PORTAL_HEADERS },
    );
  }

  const user = normalizeName(body.user);
  if (!user) {
    return NextResponse.json(
      { error: "Unknown name. Please Slack Alex for credentials." },
      { status: 401, headers: PORTAL_HEADERS },
    );
  }
  if (!passwordOk(body.password)) {
    return NextResponse.json(
      { error: "Password needed. Please Slack Alex for credentials." },
      { status: 401, headers: PORTAL_HEADERS },
    );
  }

  const kind = typeof body.kind === "string" ? body.kind : "";
  const key = typeof body.key === "string" ? body.key.slice(0, 200) : "";
  if (!KINDS.has(kind) || !key) {
    return NextResponse.json(
      { error: "Missing fields" },
      { status: 400, headers: PORTAL_HEADERS },
    );
  }
  const value = typeof body.value === "string" ? body.value : "";
  if (value.length > MAX_VALUE) {
    return NextResponse.json(
      { error: "That entry is too long." },
      { status: 413, headers: PORTAL_HEADERS },
    );
  }
  const thread =
    typeof body.thread === "string" ? body.thread.slice(0, 40) : "";
  const label = typeof body.label === "string" ? body.label.slice(0, 200) : "";

  try {
    const doc = await writeClient.create({
      _type: "catoPortalItem",
      kind,
      key,
      thread,
      label,
      value,
      author: user,
      at: new Date().toISOString(),
    });
    return NextResponse.json(
      {
        item: {
          _id: doc._id,
          kind,
          key,
          thread,
          label,
          value,
          author: user,
          at: doc.at,
        },
      },
      { headers: PORTAL_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not save. Please try again." },
      { status: 500, headers: PORTAL_HEADERS },
    );
  }
}
