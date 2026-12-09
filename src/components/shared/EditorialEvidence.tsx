import Link from "next/link";

type Reading = readonly [href: string, name: string, context: string];
type Band = readonly [heading: string, keys: readonly string[]];

const reading: Record<string, Reading> = {
  b: [
    "https://www.bcorporation.net/en-us/find-a-b-corp/company/ramp-rate-a-team-inc/",
    "B Lab’s record for RampRate",
    "B Lab lists a B Impact Score of 115.6. The directory shows what contributes to it.",
  ],
  iea: [
    "https://www.iea.org/reports/energy-and-ai",
    "International Energy Agency: Energy and AI",
    "Independent context on power demand and supply. Use it to question a capacity plan.",
  ],
  plan: [
    "/blog/your-data-center-build-needs-a-plan-b",
    "Your Data Center Build Needs a Plan B",
    "RampRate’s analysis of what happens when a site plan depends on local approvals.",
  ],
  neighbors: [
    "/blog/the-cloud-gets-rich",
    "The Cloud Gets Rich. What Do Its Neighbors Get?",
    "Tony Greenberg on putting community benefits and decision rights into the deal.",
  ],
  contract: [
    "/blog/who-gets-to-plug-in",
    "Can We Put It in the Contract?",
    "Tony Greenberg on who can connect and what a developer can commit to in writing.",
  ],
  cio: [
    "/thinking/cio-vendor-negotiation",
    "The CIO’s guide to smarter vendor negotiation",
    "Look for the costs, incentives and fallback terms the opening bid leaves out.",
  ],
  uni: [
    "https://gov.uniswap.org/t/executed-unification-proposal/25881",
    "Uniswap’s executed fee proposal",
    "Read the governance record to see which mechanism actually shipped.",
  ],
  stable: [
    "/blog/stablecoin-vs-bank-transfer",
    "Stablecoin versus bank transfer",
    "RampRate compares the sender’s total debit with what the recipient can actually use.",
  ],
  world: [
    "https://remittanceprices.worldbank.org/methodology",
    "World Bank: how to compare transfer costs",
    "The methodology separates the posted fee from the exchange-rate margin.",
  ],
  fda: [
    "https://www.fda.gov/drugs/guidances-drugs/questions-and-answers-current-good-manufacturing-practice-requirements-control-components-and-drug",
    "FDA: supplier documentation and controls",
    "Regulatory context for applicable manufacturers. It is not an endorsement of any supplier.",
  ],
  bio: [
    "/biochain/process",
    "BioChain’s supplier review process",
    "See which records BioChain asks for and when it compares the supplier shortlist.",
  ],
  ifc: [
    "https://www.ifc.org/en/insights-reports/2000/publications-handbook-stakeholderengagement--wci--1319577185063",
    "IFC’s stakeholder engagement handbook",
    "A third-party reference on involving affected communities throughout a project.",
  ],
  oecd: [
    "https://www.oecd.org/en/publications/responsible-business-conduct-due-diligence-for-project-and-asset-finance-transactions_952805e9-en.html",
    "OECD: due diligence in project finance",
    "Practical guidance on stakeholder engagement and remediation when harm occurs.",
  ],
  adr: [
    "https://www.adr.org/sites/default/files/document_repository/Guide_Mediation_Arbitration_BusinessPeople_2024.pdf",
    "American Arbitration Association: dispute resolution",
    "A reference for distinguishing negotiation, mediation and arbitration.",
  ],
  proof: [
    "/proof",
    "RampRate’s case record",
    "See named and confidential examples, with our role and the status of the work separated.",
  ],
  source: [
    "/sourcing",
    "RampRate’s published client testimony",
    "Phil Wiser describes the work across his companies and credits it with saving millions.",
  ],
  sec: [
    "https://www.sec.gov/Archives/edgar/data/1339947/000119312519306335/d833313dex991.htm",
    "ViacomCBS’s public merger announcement",
    "The SEC exhibit confirms the December 2019 merger date, not RampRate’s role.",
  ],
  growth: [
    "/thinking/fast-growth-fall-3",
    "Where fast-growth companies tend to get stuck",
    "RampRate’s essay on the cost of leaving a known operating problem unowned.",
  ],
  why: [
    "/blog/data-centers-have-a-heart",
    "The people behind the cloud",
    "Tony Greenberg’s account of what he learned from infrastructure operators at Yotta.",
  ],
  index: [
    "/service-provider-intelligence-index",
    "The Service Provider Intelligence Index",
    "See how RampRate compares IT suppliers before negotiations.",
  ],
};
const byRoute: Record<string, Band> = {
  "/practices": ["Evidence behind the work", ["proof", "b", "contract"]],
  "/about": ["What you can verify", ["b", "source", "why"]],
  "/proof": ["Check the record", ["source", "sec", "b"]],
  "/howwework": ["Look at the work before you sign", ["cio", "proof"]],
  "/process": ["What the process looks like in practice", ["cio", "proof"]],
  "/values": ["The public record", ["b", "ifc"]],
  "/expertise": ["Where to check the work", ["proof", "b"]],
  "/sourcing": ["Read before you buy capacity", ["plan", "iea", "index"]],
  "/sourcing/process": [
    "Read before you take the first bid",
    ["cio", "index", "iea"],
  ],
  "/growth": ["For the next hard decision", ["growth", "proof"]],
  "/web3": ["See the economics and the vote", ["stable", "uni"]],
  "/torque": ["Get clear on the choices", ["proof", "adr", "oecd"]],
  "/impactsoul": [
    "Give the community something it can verify",
    ["neighbors", "ifc"],
  ],
  "/biochain": ["Where the paperwork matters", ["bio", "fda"]],
  "/biochain/process": ["Read alongside the supplier records", ["fda"]],
  "/biochain/buyer-intake": ["Before you submit", ["bio"]],
  "/biochain/supplier-intake": ["Before you submit", ["bio"]],
  "/payments-advisory": ["Compare more than the fee", ["stable", "world"]],
  "/payments-advisory/intel": [
    "How payment costs are compared",
    ["stable", "world"],
  ],
  "/service-provider-intelligence-index": [
    "From the benchmark to the contract",
    ["cio", "proof"],
  ],
  "/talk-to-us": ["See where we’ve done this before", ["proof", "b"]],
  "/blog": ["Start with these", ["plan", "neighbors", "stable"]],
  "/thinking": ["Start with these", ["cio", "growth", "contract"]],
  "/careers": ["See the work you would join", ["proof", "why"]],
  "/champions": ["Know what you’re introducing", ["proof", "b"]],
};

export function EditorialEvidence({ pathname }: { pathname: string }) {
  const band = byRoute[pathname];
  if (!band) return null;
  const [heading, keys] = band;
  return (
    <aside
      aria-labelledby="editorial-evidence-heading"
      className="border-y border-ink/10 bg-warm-bg text-ink"
    >
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <h2
          className="font-display text-2xl font-bold text-balance sm:text-3xl"
          id="editorial-evidence-heading"
        >
          {heading}
        </h2>
        <ul className="mt-5 divide-y divide-ink/15">
          {keys.map((key) => {
            const [href, name, context] = reading[key];
            const linkClass =
              "font-body font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current";
            return (
              <li key={key} className="py-4">
                {href.startsWith("/") ? (
                  <Link href={href} className={linkClass}>
                    {name}
                  </Link>
                ) : (
                  <a href={href} className={linkClass}>
                    {name}
                  </a>
                )}
                <p className="mt-1.5 max-w-prose font-body text-ink-mid">
                  {context}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
