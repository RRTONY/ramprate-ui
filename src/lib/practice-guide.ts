// Copy from the RampRate Practice Guide. Change wording here, not in the pages.
export type PracticeSlug =
  "syzygy" | "stratum" | "sourcing" | "biochain" | "impactsoul" | "torque";

export type Practice = {
  slug: PracticeSlug;
  name: string;
  area: string;
  tagline: string;
  href: string;
  alt: string;
  who: string;
  why: string;
  details: [term: string, text: string][];
  useCases: [title: string, text: string][];
};

export const mission =
  "Make complex technology decisions work for business and people.";
export const vision = "Make trust the way business gets done.";

export const practiceGuide: Record<PracticeSlug, Practice> = {
  syzygy: {
    slug: "syzygy",
    name: "Syzygy",
    area: "Founder growth",
    tagline: "Sharpen before launch.",
    href: "/growth",
    alt: "A violet pencil with metal rocket fins waits on a miniature launch stand.",
    who: "Founders and growth-stage teams seeking anchor customers, a path into a new market, or help getting ready to raise capital.",
    why: "A founder can spend months chasing interest that never turns into a sale. Find where demand is real before betting the company’s runway on it.",
    details: [
      [
        "How we serve",
        "Test positioning, qualify introductions, and stay with the team through proposals and commercial milestones.",
      ],
      [
        "What you get",
        "A buyer shortlist, a market-entry plan, and named owners for the next sales milestones.",
      ],
      [
        "What counts as impact",
        "Client revenue earned or sustained adoption. An introduction is a start, not a result.",
      ],
      [
        "How fees work",
        "Published structures include scoped fees or retainers, revenue commission, and equity or tokens. The agreement sets the terms.",
      ],
    ],
    useCases: [
      [
        "First enterprise buyer.",
        "A founder turns promising calls into a pilot with a named sponsor and a clear buying decision.",
      ],
      [
        "A new market, no local network.",
        "A team tests which buyer actually needs the product before committing to a full launch.",
      ],
    ],
  },
  stratum: {
    slug: "stratum",
    name: "Stratum",
    area: "Web3 and blockchain",
    tagline: "Decentralized. Still has to turn the light on.",
    href: "/web3",
    alt: "Three wall switches are linked by visible cords to one lit bulb.",
    who: "Enterprises, protocols, foundations, and public-purpose organizations considering decentralized infrastructure.",
    why: "A shared ledger is worth building only if it solves a real coordination problem. If a simpler tool works better, that’s a good outcome.",
    details: [
      [
        "How we serve",
        "Compare decentralized and simpler alternatives, design governance, and test the use case before rollout.",
      ],
      [
        "What you get",
        "A decision on whether to proceed, a pilot scope, and a record of who can make or challenge decisions.",
      ],
      [
        "What counts as impact",
        "Adoption, a better workflow, or meaningful participation. Issuing a token is not proof of any of those.",
      ],
      [
        "How fees work",
        "No verified practice rate to quote here. Ask for written scope and terms.",
      ],
    ],
    useCases: [
      [
        "Shared records, competing operators.",
        "A consortium tests whether a shared ledger reduces reconciliation work versus a simpler database.",
      ],
      [
        "Governance nobody uses.",
        "A protocol revisits how members propose, vote on, and challenge decisions, then measures participation.",
      ],
    ],
  },
  sourcing: {
    slug: "sourcing",
    name: "RampRate Sourcing",
    area: "AI infrastructure, enterprise IT & data centers",
    tagline: "Even the cloud has a power bill.",
    href: "/sourcing",
    alt: "A small white teacup rests on a stack of server panels.",
    who: "Technology, finance, and procurement leaders buying AI capacity, renewing cloud or network contracts, or deciding whether to build, lease, or colocate.",
    why: "A cheap GPU-hour gets expensive when the job misses its deadline. Buy usable capacity, on a date and at a service level you can hold someone to.",
    details: [
      [
        "Buy for the workload",
        "Compare cloud, specialist GPU providers, colocation, and owned capacity at the same quality and service targets. For training, compare cost per completed run. For inference, compare cost per successful request at the required latency and quality. Include utilization, idle commitments, networking, data transfer, and support.",
      ],
      [
        "Use AI to read the bids",
        "Use AI to extract terms and flag differences in approved workspaces. Advisors verify each consequential finding against the signed contract, bid, or dated benchmark. Engineering, finance, and procurement own the decision.",
      ],
      [
        "What you get",
        "A comparable shortlist, a cost model you can challenge, and a contract scorecard covering delivery dates, capacity guarantees, remedies, price resets, and exit rights.",
      ],
      [
        "What counts as impact",
        "Capacity accepted on time, cost per workload delivered, and the gap between modeled and actual spend. Start with an agreed baseline and distinguish forecast savings from savings realized.",
      ],
      [
        "How fees work",
        "The practice advertises a free initial audit. Ask for written scope, who pays RampRate, and whether compensation changes by supplier or outcome.",
      ],
      [
        "Start with power you can prove",
        "Separate utility-confirmed capacity and delivery dates from promises. Check rack density, cooling, fiber, permitting, and the cost of a delayed opening. Keep a backup site or phased ramp on the table.",
      ],
      [
        "Put the neighbors in the deal",
        "Make energy, water, noise, and local benefits part of site selection and contract terms. Where Indigenous or Tribal rights are involved, start with sovereignty, consent, and the right to refuse. Name who measures each commitment and who gets to see the results.",
      ],
    ],
    useCases: [
      [
        "The inexpensive inference bid.",
        "A buyer runs the same traffic and quality test across a cloud and GPU specialist, then prices the peak-hour latency, idle commitments, and fallback capacity.",
      ],
      [
        "The data center with a promising power date.",
        "A developer checks the date against written utility evidence, compares a phased launch with a backup site, and negotiates measurable water, noise, and local benefit commitments with the host community.",
      ],
    ],
  },
  biochain: {
    slug: "biochain",
    name: "BioChain",
    area: "Biologics sourcing oversight",
    tagline: "Trust, with a magnifying glass.",
    href: "/biochain",
    alt: "An oversized jeweler’s loupe examines sample containers and their paper tags.",
    who: "Established healthcare organizations with purchasing and quality teams.",
    why: "A low price doesn’t make up for unreliable supply or missing documentation. Purchasing and quality teams need evidence they can stand behind.",
    details: [
      [
        "How we serve",
        "Support procurement requirements, supplier documentation, provenance review, and commercial oversight. Qualified professionals retain clinical and regulatory decisions.",
      ],
      [
        "What you get",
        "Documentation acceptance criteria, a procurement scope, and a handoff to the client’s quality team.",
      ],
      [
        "What counts as impact",
        "Accepted documentation, delivery reliability, and quality-adjusted cost. Purchasing data does not establish clinical benefit.",
      ],
      [
        "How fees work",
        "The practice advertises a free initial sourcing audit and describes an ongoing retainer. Its annual-spend threshold is for eligibility, not a fee.",
      ],
    ],
    useCases: [
      [
        "A supplier change.",
        "A healthcare purchasing team compares delivery reliability and documentation against its quality team’s acceptance criteria.",
      ],
      [
        "A missing paper trail.",
        "An organization documents provenance gaps and routes unresolved questions to its own quality lead for a decision.",
      ],
    ],
  },
  impactsoul: {
    slug: "impactsoul",
    name: "ImpactSoul",
    area: "Community and cultural impact",
    tagline: "Count the sprouts, not the watering cans.",
    href: "/impactsoul",
    alt: "Mismatched ceramic watering cans lean toward a single green sprout.",
    who: "NGOs, cultural institutions, mission-led organizations, and stewards of community assets.",
    why: "A project can raise money without changing life for the people it was built for. Those people should have a say in how resources are used and a way to see what they received.",
    details: [
      [
        "How we serve",
        "Design a funding and operating model with community input, defined safeguards, and agreed benefit sharing.",
      ],
      [
        "What you get",
        "A fundability plan, a record of stakeholder decisions, and a plan for measuring outcomes.",
      ],
      [
        "What counts as impact",
        "Resources reaching intended beneficiaries or a verified community outcome. Funds raised alone don’t tell you either.",
      ],
      [
        "How fees work",
        "The public movement-launch offer describes an asset-equity structure with no upfront charge. That is specific to the offer, not a general NGO or advisory rate.",
      ],
    ],
    useCases: [
      [
        "One archive, many stewards.",
        "A cultural institution defines who can make decisions about a collection and how any revenue benefits the people it represents.",
      ],
      [
        "A grant that can show its work.",
        "A nonprofit tracks resources reaching intended recipients and gathers their feedback, beyond reporting funds raised.",
      ],
    ],
  },
  torque: {
    slug: "torque",
    name: "Torque",
    area: "Critical issue coordination",
    tagline: "Before you pull harder, look at the knot.",
    href: "/torque",
    alt: "A woodworking vise holds a violet rope knot beside a tiny silver spoon.",
    who: "Founders and executives facing a serious business dispute, stalled negotiation, or reputational issue.",
    why: "When facts and deadlines are scattered, even good advice can arrive too late. An organized record and clear ownership help leaders decide what to do next.",
    details: [
      [
        "How we serve",
        "Organize facts and workstreams and coordinate independent specialists. Licensed professionals remain responsible for advice and representation.",
      ],
      [
        "What you get",
        "A situation brief, a risk and action register, and an agreed scope for specialist coordination.",
      ],
      [
        "What counts as impact",
        "A risk demonstrably reduced or a recovery realized, not a disputed or projected amount.",
      ],
      [
        "How fees work",
        "Public structures include a success fee, a retainer plus success fee, or an upfront fee with independent escrow and certification for certain matters. Terms vary.",
      ],
    ],
    useCases: [
      [
        "A stalled business dispute.",
        "An executive team brings scattered facts, deadlines, and specialist handoffs into one plan while counsel leads the legal work.",
      ],
      [
        "A sensitive vendor breakdown.",
        "A leadership team coordinates independent advisors and tracks whether agreed continuity milestones are met.",
      ],
    ],
  },
};

export const sourcingReading = [
  {
    label: "Your Data Center Build Needs a Plan B",
    href: "/blog/your-data-center-build-needs-a-plan-b",
  },
  {
    label: "The Cloud Gets Rich. What Do Its Neighbors Get?",
    href: "/blog/the-cloud-gets-rich",
  },
  {
    label: "Patience in the AI Infrastructure Gold Rush",
    href: "/blog/ai-infrastructure-gold-rush",
  },
  {
    label: "Open Compute Project: AI cluster design",
    href: "https://www.opencompute.org/projects/strategic-initiatives/cluster-designs-for-ai/",
  },
  {
    label: "FinOps Foundation: AI cost and usage",
    href: "https://www.finops.org/framework/technology-categories/ai/",
  },
];
