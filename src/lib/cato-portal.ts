// Shared helpers for the private Cato customer portal (/cato-portal).
// V1 runs without a password. Setting CATO_PORTAL_PASSWORD turns the check on
// for every read and write, with no other change needed.

const NAMES: Record<string, string> = {
  dean: "Dean",
  colin: "Colin",
  bre: "Breanne",
  breanne: "Breanne",
  alex: "Alex",
  tony: "Tony",
  ramprate: "RampRate",
};

export const PORTAL_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "no-store",
};

export function normalizeName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  return NAMES[raw.trim().toLowerCase()] ?? null;
}

export function passwordRequired(): boolean {
  return Boolean(process.env.CATO_PORTAL_PASSWORD);
}

export function passwordOk(raw: unknown): boolean {
  const expected = process.env.CATO_PORTAL_PASSWORD;
  if (!expected) return true;
  if (typeof raw !== "string") return false;
  return raw.trim().toLowerCase() === expected.trim().toLowerCase();
}
