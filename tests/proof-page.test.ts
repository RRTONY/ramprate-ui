import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";

// Tony's /proof brief (2026-12-03): the confidential infrastructure sale is
// told once (case 05), stays anonymous, and never implies RampRate brokered
// it. A second "Distributed infrastructure · confidential" note repeated it.
const src = readFileSync("src/app/proof/page.tsx", "utf8");

describe("/proof confidential infrastructure case", () => {
  it("is told once, not repeated as a separate note", () => {
    expect(src).not.toContain("Distributed infrastructure · confidential");
    expect(src.match(/later (sold|acquired)/g)?.length ?? 0).toBe(1);
  });

  it("keeps the line that the acquisition is not attributed to RampRate", () => {
    expect(src).toContain("not an outcome we attribute to RampRate");
  });

  it("drops the old search wording", () => {
    expect(src).not.toMatch(/24 years|300%/);
  });
});
