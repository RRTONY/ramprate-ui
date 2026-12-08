import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "fs";
import { NextRequest } from "next/server";
import { assertSaved } from "@/lib/assert-saved";
import { cleanDetail, readScriptResult, reportFormFailure } from "@/lib/form-failure";

// A form must never show success when the save failed (M12, Tony's rule).
// No test here posts to Slack: reportFormFailure skips it under vitest.

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });

describe("readScriptResult", () => {
  it("fails on non-2xx, unreachable, HTML pages and {ok:false}", async () => {
    expect((await readScriptResult(new Response("x", { status: 500 }))).ok).toBe(false);
    expect((await readScriptResult(null)).ok).toBe(false);
    expect((await readScriptResult(new Response("<html>err</html>"))).ok).toBe(false);
    const r = await readScriptResult(json({ ok: false, error: "quota" }));
    expect(r).toEqual({ ok: false, error: "quota" });
  });
  it("passes {ok:true}, empty and plain-text bodies", async () => {
    expect((await readScriptResult(json({ ok: true }))).ok).toBe(true);
    expect((await readScriptResult(new Response(""))).ok).toBe(true);
    expect((await readScriptResult(new Response("OK"))).ok).toBe(true);
  });
});

describe("assertSaved (what the forms call before showing success)", () => {
  it("throws on non-2xx and on {ok:false}", async () => {
    await expect(assertSaved(json({ ok: false }, 502))).rejects.toThrow();
    await expect(assertSaved(json({ ok: false }, 200))).rejects.toThrow();
  });
  it("accepts {ok:true}", async () => {
    await expect(assertSaved(json({ ok: true }))).resolves.toBeUndefined();
  });
});

describe("reportFormFailure", () => {
  it("logs [form-failure] and never posts to Slack in tests", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    await reportFormFailure("t", "boom");
    expect(err).toHaveBeenCalledWith(expect.stringContaining("[form-failure] t: boom"));
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
    err.mockRestore();
  });
});

const routes = [
  ["payments-intake", "GOOGLE_APPS_SCRIPT_URL"],
  ["engagement-intake", "ENGAGEMENT_INTAKE_SCRIPT_URL"],
  ["supplier-intake", "GOOGLE_APPS_SCRIPT_URL"],
] as const;

describe.each(routes)("/api/%s", (name, env) => {
  const old = process.env[env];
  beforeEach(() => {
    process.env[env] = "https://script.example/exec";
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    if (old === undefined) delete process.env[env];
    else process.env[env] = old;
  });
  const call = async () => {
    const { POST } = await import(`@/app/api/${name}/route`);
    return POST(
      new NextRequest("http://localhost/api/x", {
        method: "POST",
        body: JSON.stringify({ formData: { a: "b" }, a: "b" }),
      }),
    );
  };

  it("returns non-2xx when the Apps Script answers 200 {ok:false}", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ ok: false, error: "x" }));
    const res = await call();
    expect(res.status).toBe(502);
    expect((await res.json()).ok).toBe(false);
  });
  it("returns non-2xx when the Apps Script is unreachable", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("down"));
    expect((await call()).status).toBe(502);
  });
  it("returns ok when the Apps Script says ok", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ ok: true }));
    const res = await call();
    expect(res.status).toBe(200);
  });
});

describe("forms check the save before showing success", () => {
  it("payments form checks the intake save before the RFP preview", () => {
    const src = readFileSync("src/components/payments/PaymentsIntakeForm.tsx", "utf8");
    const a = src.indexOf("await assertSaved(saved)");
    expect(a).toBeGreaterThan(0);
    expect(a).toBeLessThan(src.indexOf('fetch("/api/payments-rfp"'));
  });
  it("engagement and supplier stage 1 forms use assertSaved", () => {
    for (const f of [
      "src/components/engage/EngagementIntakeForm.tsx",
      "src/components/supplier/SupplierIntakeStage1Form.tsx",
    ]) {
      expect(readFileSync(f, "utf8")).toContain("await assertSaved(res)");
    }
  });
});

describe("cleanDetail", () => {
  it("strips angle brackets and newlines and caps length", () => {
    const out = cleanDetail("<!channel>\nbad <@U1> " + "x".repeat(300));
    expect(out).not.toMatch(/[<>\n]/);
    expect(out.length).toBeLessThanOrEqual(120);
  });
});
