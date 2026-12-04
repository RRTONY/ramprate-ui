import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// A static essay (src/app/blog/<slug>/route.ts) can also have a Sanity record so
// it shows on the /blog list. If [slug]/page.tsx doesn't skip that slug, Next
// builds the same address twice and EVERY deploy fails (2026-12-05).
describe("static blog essays", () => {
  it("are all skipped by the [slug] page", () => {
    const blog = path.join(process.cwd(), "src/app/blog");
    const page = readFileSync(path.join(blog, "[slug]/page.tsx"), "utf8");
    const statics = readdirSync(blog).filter((d) =>
      existsSync(path.join(blog, d, "route.ts")),
    );
    expect(statics.length).toBeGreaterThan(0);
    for (const slug of statics) expect(page, slug).toContain(`"${slug}"`);
  });
});
