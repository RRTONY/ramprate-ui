"use client";

import { usePathname } from "next/navigation";
import { EditorialEvidence } from "./EditorialEvidence";
import "./editorial-copy.css";

const flowReadingRoutes = new Set([
  "/flow",
  "/flow/bio",
  "/flow/combined-report",
  "/flow/conductor-playbook",
  "/flow/credibility-timeline",
  "/flow/efficacy",
  "/flow/find-your-path",
  "/flow/inspirations",
  "/flow/intel",
  "/flow/journey",
  "/flow/ma-playbook",
  "/flow/magic-questions",
  "/flow/origin-story",
  "/flow/protocol",
  "/flow/relationship-calculator",
  "/flow/sample-reports",
  "/flow/science",
  "/flow/team-builder",
  "/flow/why-teams-fail",
  "/flow/compute-core",
]);
const editorialRoutes = new Set([
  "/talk-to-us",
  "/payments-advisory",
  "/payments-advisory/intel",
  "/payments-advisory/intake",
  "/service-provider-intelligence-index",
  "/thinking",
  "/blog",
  "/search",
  "/about",
  "/proof",
  "/howwework",
  "/values",
  "/process",
  "/expertise",
  "/champions",
  "/careers",
  "/sourcing",
  "/sourcing/process",
  "/growth",
  "/web3",
  "/torque",
  "/impactsoul",
  "/biochain",
  "/biochain/process",
  "/biochain/buyer-intake",
  "/biochain/supplier-intake",
  "/practices",
]);

export function ConditionalChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const segments = pathname?.split("/").filter(Boolean) || [];
  // /artifacts/[slug] artifact pages render standalone (no site nav/footer
  // around the sandboxed iframe) - but not the /artifacts listing itself
  // or /artifacts/admin, which should feel like normal parts of the site.
  // Segment-based check (not a string-prefix check) so a real artifact
  // slugged e.g. "admin-something" isn't mistaken for the admin route.
  const isStandaloneArtifact =
    segments[0] === "artifacts" &&
    segments.length === 2 &&
    segments[1] !== "admin";
  const isStandalonePage =
    segments[0] === "biochain-partner-faq" ||
    segments[0] === "kumbaya" ||
    segments[0] === "active-pharm-form" ||
    segments[0] === "nuamino-needs-analysis" ||
    segments[0] === "oauth" ||
    segments[0] === "starnews" ||
    segments[0] === "starnews-proposal" ||
    segments[0] === "kula-proposal" ||
    segments[0] === "cato-brief" ||
    segments[0] === "cato-brief-strategic" ||
    segments[0] === "cato-digital-financing" ||
    segments[0] === "tsi-partnership" ||
    segments[0] === "tsi-phase-one";
  const isTorqueCounselPortal =
    segments[0] === "torque" && segments[1] === "counsel";
  const hideChrome =
    pathname?.startsWith("/flow") ||
    isStandaloneArtifact ||
    isStandalonePage ||
    isTorqueCounselPortal;

  const editorial =
    editorialRoutes.has(pathname ?? "") ||
    flowReadingRoutes.has(pathname ?? "");

  return (
    <>
      {!hideChrome && header}
      <main
        data-rr-prose={!hideChrome || editorial ? "" : undefined}
        className="min-h-screen"
        data-rr-editorial={editorial ? segments[0] : undefined}
      >
        {children}
        {pathname && editorial && <EditorialEvidence pathname={pathname} />}
      </main>
      {!hideChrome && footer}
    </>
  );
}
