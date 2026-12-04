import { describe, it, expect, vi } from "vitest";
import { readFileSync, readdirSync, statSync } from "fs";
import path from "path";
import { submitNetlifyForm, NETLIFY_FORMS_PATH } from "@/lib/netlify-form";

const ok = () => vi.fn(async () => new Response("", { status: 200 }));
const form = (fields: Record<string, string>) => {
  const d = new FormData();
  for (const [k, v] of Object.entries(fields)) d.append(k, v);
  return d;
};

describe("submitNetlifyForm", () => {
  it("posts url-encoded fields to the static forms file, not '/'", async () => {
    const f = ok();
    await submitNetlifyForm(
      form({ "form-name": "contact", email: "a@b.co", message: "Hi & bye" }),
      f,
    );
    expect(f).toHaveBeenCalledOnce();
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/netlify-forms.html");
    expect(init.method).toBe("POST");
    expect(String(init.body)).toBe(
      "form-name=contact&email=a%40b.co&message=Hi+%26+bye",
    );
  });

  it("throws when Netlify does not accept the post, so the visitor sees an error", async () => {
    const f = vi.fn(async () => new Response("Not found", { status: 404 }));
    await expect(
      submitNetlifyForm(form({ "form-name": "contact" }), f),
    ).rejects.toThrow("404");
  });

  it("throws on a network failure", async () => {
    const f = vi.fn(async () => {
      throw new TypeError("network");
    });
    await expect(
      submitNetlifyForm(form({ "form-name": "newsletter" }), f),
    ).rejects.toThrow("network");
  });

  it("refuses a post without a form-name (Netlify would drop it)", async () => {
    const f = ok();
    await expect(
      submitNetlifyForm(form({ email: "a@b.co" }), f),
    ).rejects.toThrow("form-name");
    expect(f).not.toHaveBeenCalled();
  });
});

describe("site forms", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const n of readdirSync(dir)) {
      const p = path.join(dir, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.tsx?$/.test(n)) files.push(p);
    }
  };
  walk(path.resolve(import.meta.dirname, "../src"));

  it("no component posts a form to '/' (Next.js answers 200 and the entry is lost)", () => {
    const bad = files.filter((f) =>
      /fetch\(\s*["']\/["']/.test(readFileSync(f, "utf8")),
    );
    expect(bad).toEqual([]);
  });

  it("every form name the site posts is declared in the static forms file", () => {
    const declared = readFileSync(
      path.resolve(
        import.meta.dirname,
        "../public",
        NETLIFY_FORMS_PATH.slice(1),
      ),
      "utf8",
    );
    for (const name of [
      "contact",
      "contact-section",
      "newsletter",
      "attorney-rfi",
    ]) {
      expect(declared).toContain(`<form name="${name}"`);
    }
  });
});
