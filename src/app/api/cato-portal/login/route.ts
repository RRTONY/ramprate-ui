import { NextResponse } from "next/server";
import {
  PORTAL_HEADERS,
  normalizeName,
  passwordOk,
  passwordRequired,
} from "@/lib/cato-portal";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    // fall through to the name check
  }
  const user = normalizeName(body.name);
  if (!user || !passwordOk(body.password)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "That name or password did not work. Please send Alex a Slack message for credentials.",
      },
      { status: 401, headers: PORTAL_HEADERS },
    );
  }
  return NextResponse.json(
    { ok: true, user, passwordRequired: passwordRequired() },
    { headers: PORTAL_HEADERS },
  );
}
