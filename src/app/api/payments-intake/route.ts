import { NextRequest, NextResponse } from "next/server";
import { readScriptResult, reportFormFailure } from "@/lib/form-failure";

export async function POST(req: NextRequest) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

  if (!scriptUrl) {
    await reportFormFailure("payments-advisory", "script URL env var is not set");
    return NextResponse.json(
      { ok: false, error: "Payments intake is not configured." },
      { status: 500 },
    );
  }

  const body = await req.json();
  const sourceUrl = req.headers.get("referer") || body.sourceUrl || "";

  const BRAND_NAMES: Record<string, string> = {
    "ramprate.com": "RampRate",
    "tonygreenberg.com": "TonyGreenberg",
  };

  let projectName = "Payments - Unknown";
  try {
    const hostname = new URL(sourceUrl).hostname.replace(/^www\./, "");
    projectName = `Payments - ${BRAND_NAMES[hostname] || hostname}`;
  } catch {}

  const payload = {
    formData: body.formData,
    files: [],
    sourceUrl,
    projectName,
  };

  const res = await fetch(scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => null);

  const result = await readScriptResult(res);
  if (!result.ok) {
    await reportFormFailure("payments-advisory", result.error);
    return NextResponse.json(
      { ok: false, error: "Submission failed." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
