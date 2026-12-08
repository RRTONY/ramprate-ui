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

describe("/proof structure (Tony's brief, 2026-12-04 pass)", () => {
  it("leads with three cases that each answer the same four questions", () => {
    const lead = src.slice(
      src.indexOf("const LEAD_CASES"),
      src.indexOf("const MORE_CASES"),
    );
    for (const field of [
      "problem:",
      "did:",
      "result:",
      "confidential:",
      "stage:",
    ]) {
      expect(lead.split(field).length - 1).toBe(3);
    }
    for (const label of [
      "The problem",
      "What RampRate did",
      "Result to date",
      "What stays confidential",
    ]) {
      expect(src).toContain(label);
    }
  });

  it("every other case still names its stage", () => {
    const more = src.slice(
      src.indexOf("const MORE_CASES"),
      src.indexOf("const LEGACY_RESULTS"),
    );
    expect(more.split("stage:").length - 1).toBe(3);
  });

  it("shows the B Impact Score once, in the B Lab section", () => {
    expect(src.match(/115\.6/g)?.length).toBe(1);
  });

  it("no longer explains the practices (the practice pages do)", () => {
    expect(src).not.toContain("What the work actually takes");
  });

  it("asks for the hero picture first and keeps it light", () => {
    expect(src).toMatch(/fetchPriority="high"/);
    expect(src).toMatch(/quality=\{45\}/);
  });
});

describe("/proof logo wall (M11)", () => {
  const logos = src.slice(src.indexOf("const LOGOS"), src.indexOf("const VOICES"));

  it("shows 12 logos or fewer, no long name cloud", () => {
    expect(logos.match(/\{ name: "/g)?.length ?? 0).toBeLessThanOrEqual(12);
    expect(src).not.toContain("NAME_CLOUD");
  });

  it("keeps the logo disclaimer", () => {
    expect(src).toContain("Logos remain the property of their respective owners");
  });

  it("names no infrastructure-sale company or buyer", () => {
    expect(logos).not.toMatch(/Archon|EOS|Arch\b/);
    expect(src).toContain("the buyer, terms and our advisory scope remain confidential");
  });
});

describe("/proof headline numbers appear once (M11)", () => {
  const count = (re: RegExp) => src.match(re)?.length ?? 0;
  it("$10B+, 50+, $13M, 27% and 40% each appear once", () => {
    expect(count(/\$10B\+/g)).toBe(1);
    expect(count(/50\+/g)).toBe(1);
    expect(count(/\$13M/g)).toBe(1);
    expect(count(/27% (savings|saved)/g)).toBe(1);
    expect(count(/40% saved/g)).toBe(1);
  });
});

describe("/proof older work is a compact disclosure (M11)", () => {
  const block = src.slice(src.indexOf('id="history"') - 80, src.indexOf('id="history"') + 200);
  it("uses a native details element, closed by default", () => {
    expect(src).toMatch(/<details\s+id="history"/);
    expect(block).not.toMatch(/\bopen\b(?!=)/);
    expect(src).toContain("<summary");
  });
  it("no longer renders the five-column legacy grid", () => {
    expect(src).not.toContain("lg:grid-cols-5");
  });
});

describe("/proof links and meta (M11 lane B)", () => {
  it("has no link to the home page labelled as an example or testimonial", () => {
    expect(src).not.toMatch(/href: "\/", label:/);
  });
  it("tel links carry no hidden direction marks", async () => {
    const { toTelHref } = await import("@/lib/utils");
    expect(toTelHref("+1‪(909) 235-9945‬")).toBe("+19092359945");
  });
  it("og image has width, height and alt", () => {
    expect(src).toMatch(/width: 1200,\s+height: 630,\s+alt:/);
  });
});
