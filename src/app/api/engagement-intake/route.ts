import { NextRequest, NextResponse } from "next/server";
import { readScriptResult, reportFormFailure } from "@/lib/form-failure";

export async function POST(req: NextRequest) {
  const scriptUrl = process.env.ENGAGEMENT_INTAKE_SCRIPT_URL;

  if (!scriptUrl) {
    await reportFormFailure("talk-to-us", "script URL env var is not set");
    return NextResponse.json(
      { ok: false, error: "Engagement intake is not configured." },
      { status: 500 },
    );
  }

  const payload = await req.json();

  const res = await fetch(scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(payload).toString(),
  }).catch(() => null);

  const result = await readScriptResult(res);
  if (!result.ok) {
    await reportFormFailure("talk-to-us", result.error);
    return NextResponse.json(
      { ok: false, error: "Submission failed." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
