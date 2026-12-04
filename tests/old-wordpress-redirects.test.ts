import { describe, expect, it } from "vitest";
import config from "../next.config";

// Site-wide link check 2026-12-05: posts still link to these WordPress-era
// addresses. Each must redirect permanently to a page that exists.
const OLD_TO_NEW: [string, string][] = [
  [
    "/ramprate-is-b-certified-corp-the-accolade-is-a-clear-sign-our-business-is-on-the-right-track",
    "/blog/b-corp-certified",
  ],
  ["/flow/origin", "/flow/origin-story"],
  [
    "/if-cloud-is-mainstream-2",
    "/blog/if-cloud-is-mainstream-2-existing-cloud",
  ],
  [
    "/from-supply-chain-to-blockchain-heal-the-body-mind-and-earth",
    "/blog/supply-chain-blockchain-heal",
  ],
  ["/tonys", "/blog/supply-chain-blockchain-heal"],
  [
    "/the-ball-and-blockchain-obstacles-to-a-world-changing-trajectory",
    "/thinking/ball-and-blockchain",
  ],
  ["/ramprate", "/"],
];

describe("old WordPress addresses", () => {
  it("redirect permanently to the current page", async () => {
    const redirects = await config.redirects!();
    for (const [source, destination] of OLD_TO_NEW) {
      expect(redirects, source).toContainEqual({
        source,
        destination,
        permanent: true,
      });
    }
  });
});
