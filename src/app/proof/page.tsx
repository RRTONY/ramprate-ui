import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";
import JsonLd, { breadcrumbJsonLd } from "@/components/shared/JsonLd";

const TITLE = "Proof of Judgment Under Pressure | RampRate";
const DESCRIPTION =
  "Selected RampRate work in governance, recovery, infrastructure and regenerative health, with clear outcomes and engagement status since 2000.";

const FALLBACK_METADATA: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "RampRate case studies",
    "client results",
    "critical issue management",
    "enterprise advisory results",
    "Certified B Corp advisory",
  ],
  alternates: { canonical: "/proof" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://ramprate.com/proof",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageSeo("/proof");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

const STATS = [
  { value: "Since 2000", label: "Trusted through multiple market cycles" },
  { value: "$10B+", label: "Decisions transacted" },
  { value: "50+", label: "Countries reached" },
];

type CaseLinkTarget = { href: string; label: string; external?: boolean };

// The three most consequential recent cases, each answering the same four
// questions (Tony's /proof brief, 2026-12-03). Wording stays inside what is
// already public; nothing here claims a result that has not happened.
const LEAD_CASES = [
  {
    num: "01",
    image: "/proof/case-meridian.webp",
    alt: "Wild mountain streams pass through a hand-built lock into one calm channel.",
    title: "Meridian: stabilizing a digital-asset enterprise under pressure",
    link: null as CaseLinkTarget | null,
    stage: "Active engagement",
    problem:
      "A fast-moving critical situation crossed governance, token economics, compliance, institutional relationships and stakeholder trust.",
    did: "Assembled the decision structure, exposed the failure modes and mapped the people capable of changing the outcome.",
    result:
      "Delivered a 20-person decision-maker map and governance findings. Resolution work remains active; no settlement is claimed.",
    confidential:
      "Meridian is named; the people involved, the findings and any terms are not.",
  },
  {
    num: "02",
    image: "/proof/case-torque.webp",
    alt: "Frayed ropes enter a rope-making machine and emerge as one load-bearing line.",
    title: "TORQUE: turning a legal crisis into recovery architecture",
    link: { href: "/torque", label: "TORQUE" } as CaseLinkTarget | null,
    stage: "Signed engagement",
    problem:
      "A high-value dispute needed more than litigation: the right counsel, financial analysis, claims strategy, evidence discipline and aligned incentives.",
    did: "Turned a fragmented problem into an accountable recovery program, with senior coordination across every specialty.",
    result:
      "Specialists and recovery economics are aligned. Recovery is pending; no cash outcome is claimed.",
    confidential: "The parties, the dispute and the amounts.",
  },
  {
    num: "03",
    image: "/proof/case-biochain.webp",
    alt: "A botanical source moves through a visible chain of inspection into a protected shipment.",
    title: "BioChain: building trust into regenerative-health supply chains",
    link: { href: "/biochain", label: "BioChain" } as CaseLinkTarget | null,
    stage: "Live pilot",
    problem:
      "Peptides, APIs and clinical products move through fragmented markets where price is visible but provenance often is not.",
    did: "Adapted RampRate's intelligence engine to qualification, documentation, chain of custody, cross-border supply and commercial fit.",
    result:
      "A supplier qualification framework, international relationships and a reseller pathway are in place. Commercial results will follow verified transactions.",
    confidential: "Supplier and buyer names.",
  },
];

// Further recent work, shorter: each still names its real stage.
const MORE_CASES = [
  {
    title: "XPRIZE and DEVxDAO: convening a grant collaboration",
    link: {
      href: "/blog/devxdao-xprize-grant",
      label: "XPRIZE",
    } as CaseLinkTarget | null,
    stage: "Public announcement",
    desc: "A January 2023 collaboration around decentralized community governance. RampRate's published role was convening and coordinating partners, impact strategy and ecosystem development. A grant in excess of €3 million was announced; the linked article documents RampRate's role, not that the funds were disbursed.",
  },
  {
    title:
      "Confidential infrastructure company: entering the enterprise market",
    link: null as CaseLinkTarget | null,
    stage: "Completed advisory",
    desc: "Long-term advice to a distributed infrastructure platform on enterprise positioning and relationships. The company was later acquired; the buyer, terms and our advisory scope remain confidential, and the acquisition is not an outcome we attribute to RampRate.",
  },
  {
    title: "ImpactSoul: building a regenerative platform",
    link: {
      href: "https://impactsoul.is/",
      label: "ImpactSoul",
      external: true,
    } as CaseLinkTarget | null,
    stage: "Platform build",
    desc: "A public platform for asset design, community economics and regenerative capital. The site is live and partners are assembled. This is a venture build, not a completed client outcome; project outcomes will be reported when verified.",
  },
];

const LEGACY_RESULTS = [
  {
    value: "$13M saved",
    desc: "Seven data centers, cloud and managed services benchmarked. Costs reduced 26% and SLAs improved 74%.",
  },
  {
    value: "50+ Microsoft studies",
    desc: "Digital media, product, market and alliance research built for decisions, not shelfware.",
  },
  {
    value: "27% savings at eBay",
    desc: "Contract economics improved while strategic supplier relationships became stronger.",
  },
  {
    value: "40% saved under urgency",
    desc: "Emergency supplier decision compressed by months while confidentiality and executive confidence held.",
  },
  {
    value: "4 years with NOIA",
    desc: "Advisory plus board and investor recruitment, as RampRate publicly reports.",
    link: { href: "/", label: "See the example" },
  },
];

const LOGOS = [
  { name: "Microsoft", file: "microsoft.png" },
  { name: "Goldman Sachs", file: "goldman-sachs.svg" },
  { name: "Nike", file: "nike.svg" },
  { name: "Sony", file: "sony.svg" },
  { name: "Intel", file: "intel.svg" },
  { name: "PayPal", file: "paypal.svg" },
  { name: "Verizon", file: "verizon.svg" },
  { name: "AT&T", file: "at-t.png" },
  { name: "eBay", file: "ebay.png" },
  { name: "Accenture", file: "accenture.png" },
  { name: "JPMorgan Chase", file: "jpmorgan.png" },
  { name: "NBC", file: "nbc.svg" },
];

const NAME_CLOUD = [
  "Citigroup",
  "Bain & Company",
  "McKinsey & Company",
  "Bridgewater",
  "Broadcom",
  "Blizzard Entertainment",
  "Audible",
  "Expedia",
  "Fidelity",
  "FOX",
  "Yahoo",
  "Vodafone",
  "AOL",
  "Aon",
  "Arch",
  "Archon",
  "BlackLine",
  "Catalina",
  "CCP Games",
  "Commonwealth Bank",
  "Constant Contact",
  "Credit.com",
  "Cushman & Wakefield",
  "DRW",
  "EOS",
  "Hearst",
  "McGraw Hill",
  "Miramax",
  "MTV",
  "NHL",
  "NPR",
  "Riot Games",
  "San Francisco Chronicle",
  "Snapchat",
  "Sony Music",
  "StubHub",
  "Sun Microsystems",
  "Technicolor",
  "Ticketmaster",
  "Virgin",
  "Zurich",
];

const VOICES = [
  {
    kind: "Product strategy",
    quote:
      "Their access, granular approach and understanding of our corporate strategy differentiate their offering.",
    name: "Gary Share",
    role: "Windows Marketing and Product, Microsoft",
    link: null as { href: string; label: string } | null,
  },
  {
    kind: "Long-term partnership",
    quote:
      "They saved us millions, created agility and new budget out of thin air with each engagement.",
    name: "Phil Wiser",
    role: "EVP & CTO, ViacomCBS",
    link: { href: "/", label: "Public testimonial" },
  },
  {
    kind: "Commercial leverage",
    quote: "They hit 27% savings and the relationships are stronger than ever.",
    name: "Paul Santana",
    role: "Manager of Data Center Operations, eBay",
    link: { href: "/sourcing", label: "Public testimonial" },
  },
];

const SCORE_PROOF = [
  {
    value: "Top 9%",
    label: "approximate score rank in B Lab's last public company dataset",
  },
  {
    value: "Top 3.6%",
    label: "approximate recertification improvement rate",
  },
  { value: "2.27×", label: "the 50.9 ordinary-business median" },
];

const eyebrowClass =
  "text-xs font-semibold tracking-[0.2em] uppercase text-[oklch(0.43_0.14_298)] font-body";

function CaseLink({
  link,
  children,
}: {
  link: CaseLinkTarget | null;
  children: string;
}) {
  if (!link) return <>{children}</>;
  const idx = children.indexOf(link.label);
  const before = children.slice(0, idx);
  const after = children.slice(idx + link.label.length);
  return (
    <>
      {before}
      {link.external ? (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2"
        >
          {link.label}
        </a>
      ) : (
        <Link
          href={link.href}
          className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2"
        >
          {link.label}
        </Link>
      )}
      {after}
    </>
  );
}

export default function ProofPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          { name: "Proof", url: "https://ramprate.com/proof" },
        ])}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-[oklch(0.28_0.04_178)]">
        <div className="absolute inset-0">
          <Image
            src="/proof/hero.webp"
            alt="A glowing bridge spans a misty canyon between waterfalls and snow-capped mountains at dusk, reached by a winding lit path."
            fill
            priority
            fetchPriority="high"
            quality={45}
            sizes="100vw"
            className="object-cover object-right opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.28_0.04_178)] via-[oklch(0.28_0.04_178)]/90 to-[oklch(0.28_0.04_178)]/50" />
        </div>
        <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[oklch(0.88_0.08_162)] font-body mb-4 block">
              Proof of Judgment Under Pressure
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-display">
              We solve the problems that do not fit in a box.
            </h1>
            <p className="text-[oklch(0.94_0.03_162)] text-lg sm:text-xl leading-relaxed mb-4 font-display italic">
              For 25 years, leaders have called RampRate when the decision was
              expensive, the facts were incomplete and the consequences were
              real.
            </p>
            <p className="text-white/70 text-base leading-relaxed mb-10 font-body">
              The work now spans critical situations, governance, recovery,
              regenerative health, digital assets and infrastructure. Different
              doors. The same instrument: research deeply, find the leverage,
              assemble the right people and carry the outcome through.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#recent"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md text-sm font-semibold bg-[oklch(0.88_0.08_162)] text-[oklch(0.28_0.04_178)] hover:bg-[oklch(0.94_0.05_162)] transition-all font-body"
              >
                See the Work
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md text-sm font-semibold border-2 border-[oklch(0.88_0.08_162)]/50 text-white hover:bg-white/10 transition-all font-body"
              >
                Tell Us What Is Broken
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Signal stats bar */}
      <section
        aria-label="RampRate at a glance"
        className="bg-[oklch(0.98_0.01_81)] border-b border-[oklch(0.88_0.01_117)]"
      >
        <div className="max-w-[1180px] mx-auto grid grid-cols-3">
          {STATS.map((stat, i) => {
            const notLast = i !== STATS.length - 1;
            return (
              <div
                key={stat.label}
                className={`text-center px-2 sm:px-3 py-6 border-[oklch(0.88_0.01_117)] ${
                  notLast ? "border-r" : ""
                }`}
              >
                <div className="text-lg sm:text-2xl font-bold text-[oklch(0.28_0.04_178)] font-display">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs text-[oklch(0.42_0.02_168)] font-body">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Use Cases */}
      <section
        id="recent"
        className="relative overflow-hidden py-14 sm:py-20 bg-[oklch(0.96_0.01_80)]"
      >
        <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-6">
            <span className={eyebrowClass}>Selected Work</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight font-display text-[oklch(0.24_0.02_172)]">
              Different problems. The same judgment under pressure.
            </h2>
          </div>
          <p className="pb-6 mb-10 border-y border-[oklch(0.88_0.01_117)] py-4 text-sm text-[oklch(0.42_0.02_168)] font-body">
            <strong className="text-[oklch(0.24_0.02_172)]">
              Confidentiality protects our partners.
            </strong>{" "}
            Each example names its actual stage: completed advisory, active or
            signed engagement, live pilot or platform build. A signed mandate is
            not a recovered dollar.
          </p>
          <div className="grid lg:grid-cols-3 gap-x-8 gap-y-12">
            {LEAD_CASES.map((c, i) => (
              <article
                key={c.num}
                className={`sm:grid sm:grid-cols-[38%_1fr] sm:gap-6 sm:items-start lg:block ${
                  i !== 0
                    ? "lg:border-l lg:border-[oklch(0.88_0.01_117)] lg:pl-8"
                    : ""
                }`}
              >
                <div className="relative aspect-[16/10] mb-4 sm:mb-0 lg:mb-4 rounded-lg overflow-hidden bg-[oklch(0.28_0.04_178)]">
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    quality={60}
                    sizes="(min-width: 1180px) 360px, (min-width: 1024px) 30vw, (min-width: 640px) 290px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[oklch(0.43_0.14_298)] font-mono">
                      {c.num}
                    </span>
                    <span className="px-2.5 py-1 bg-[oklch(0.94_0.02_303)] text-[oklch(0.43_0.14_298)] text-[11px] font-bold uppercase tracking-wide font-mono">
                      {c.stage}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold leading-snug font-display text-[oklch(0.24_0.02_172)]">
                    <CaseLink link={c.link}>{c.title}</CaseLink>
                  </h3>
                  <dl className="mt-4 space-y-3 text-[15px] leading-relaxed font-body">
                    {(
                      [
                        ["The problem", c.problem],
                        ["What RampRate did", c.did],
                        ["Result to date", c.result],
                        ["What stays confidential", c.confidential],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label}>
                        <dt className="text-xs font-bold uppercase tracking-wide text-[oklch(0.43_0.14_298)] font-mono">
                          {label}
                        </dt>
                        <dd
                          className={`mt-1 ${
                            label === "Result to date"
                              ? "font-semibold text-[oklch(0.24_0.02_172)]"
                              : "text-[oklch(0.42_0.02_168)]"
                          }`}
                        >
                          {text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>

          {/* Further recent work: shorter, same honesty about stage */}
          <div className="mt-14 pt-8 border-t-2 border-[oklch(0.28_0.04_178)]">
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-[oklch(0.24_0.02_172)]">
              More recent work
            </h3>
            <div className="mt-6">
              {MORE_CASES.map((c) => (
                <div
                  key={c.title}
                  className="grid sm:grid-cols-[27%_1fr] gap-2 sm:gap-8 py-5 border-t border-[oklch(0.88_0.01_117)]"
                >
                  <div>
                    <h4 className="text-base font-bold leading-snug font-display text-[oklch(0.24_0.02_172)]">
                      <CaseLink link={c.link}>{c.title}</CaseLink>
                    </h4>
                    <span className="mt-2 inline-block text-xs font-bold uppercase tracking-wide text-[oklch(0.43_0.14_298)] font-mono">
                      {c.stage}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 25-Year Foundation */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-[oklch(0.96_0.01_80)]">
        <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8">
          <span className={eyebrowClass}>The 25-Year Foundation</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight font-display text-[oklch(0.24_0.02_172)]">
            New categories. Old discipline.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
            The recent work is credible because it sits on decades of measurable
            results inside complex enterprises.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-[oklch(0.88_0.01_117)]">
            {LEGACY_RESULTS.map((r, i) => (
              <div
                key={r.value}
                className={`pt-6 pb-2 border-[oklch(0.88_0.01_117)] ${
                  i % 2 !== 0 ? "sm:border-l sm:pl-6" : ""
                } ${i !== 0 ? "lg:border-l lg:pl-5" : ""}`}
              >
                <div className="text-xl font-bold text-[oklch(0.24_0.02_172)] font-display">
                  {r.value}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
                  {r.desc}
                  {r.link && (
                    <>
                      {" "}
                      <Link
                        href={r.link.href}
                        className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2"
                      >
                        {r.link.label}
                      </Link>
                      .
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Trust Wall */}
      <section
        id="clients"
        className="relative py-14 sm:py-20 bg-[oklch(0.98_0.01_81)]"
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <span className={eyebrowClass}>The Relationship Constellation</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight font-display text-[oklch(0.24_0.02_172)]">
            Trusted by leaders who could not afford theater.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
            A selection of organizations represented in RampRate&apos;s public
            client record. Logos remain the property of their respective owners.
          </p>
          <div className="mt-8 grid grid-cols-3 sm:grid-cols-6 border-t border-l border-[oklch(0.85_0.01_100)]">
            {LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center bg-white border-r border-b border-[oklch(0.85_0.01_100)] p-4 min-h-[70px] sm:min-h-[82px]"
              >
                <Image
                  src={`/proof/logos/${logo.file}`}
                  alt={logo.name}
                  width={132}
                  height={50}
                  className="object-contain w-full h-auto max-w-[132px] max-h-[50px]"
                  unoptimized={logo.file.endsWith(".svg")}
                />
              </div>
            ))}
          </div>
          <details className="mt-6 border-t border-b border-[oklch(0.85_0.01_100)]">
            <summary className="cursor-pointer min-h-11 flex items-center text-xs font-bold uppercase tracking-wide text-[oklch(0.28_0.04_178)] font-mono">
              See {NAME_CLOUD.length} more public client names
            </summary>
            <div className="flex flex-wrap gap-2 pb-4">
              {NAME_CLOUD.map((name) => (
                <span
                  key={name}
                  className="px-2.5 py-1.5 bg-white text-[oklch(0.24_0.02_172)] text-[11px] font-bold tracking-wide font-mono"
                >
                  {name}
                </span>
              ))}
            </div>
          </details>
          <p className="mt-8 text-center text-xs text-[oklch(0.42_0.02_168)] font-body">
            The full historical client record contains more than 100
            organizations. A logo indicates a past or present working
            relationship, not necessarily a current endorsement. Confidential
            recent engagements are intentionally unnamed.
          </p>
        </div>
      </section>

      {/* Voices */}
      <section
        id="voices"
        className="relative py-14 sm:py-20 bg-[oklch(0.96_0.01_80)]"
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <span className={eyebrowClass}>The People and the Record</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight font-display text-[oklch(0.24_0.02_172)]">
            More than a sourcing story.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
            These are attributed voices from established engagements. We will
            add newer client testimony only when partners approve publication.
          </p>
          <div className="mt-8 grid sm:grid-cols-3 gap-8">
            {VOICES.map((v) => (
              <blockquote
                key={v.name}
                className="pt-6 border-t border-[oklch(0.88_0.01_117)]"
              >
                <span className="block text-[oklch(0.43_0.14_298)] text-xs font-bold mb-2.5">
                  {v.kind}
                </span>
                <p className="text-lg leading-relaxed font-display text-[oklch(0.24_0.02_172)]">
                  &ldquo;{v.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm text-[oklch(0.42_0.02_168)] font-body">
                  <strong className="block text-[oklch(0.24_0.02_172)]">
                    {v.name}
                  </strong>
                  {v.role}
                  {v.link && (
                    <>
                      {" · "}
                      <Link
                        href={v.link.href}
                        className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2 inline-block py-2"
                      >
                        {v.link.label}
                      </Link>
                    </>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* B Corp / Impact */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-[oklch(0.94_0.02_305)]">
        <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-[190px_1fr] gap-8 items-start">
            <a
              href="https://www.bcorporation.net/en-us/find-a-b-corp/company/ramp-rate-a-team-inc/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row sm:flex-col items-center gap-4 sm:gap-2 text-[oklch(0.28_0.04_178)]"
            >
              <Image
                src="/b-lab-certified.svg"
                alt="Certified B Corp"
                width={88}
                height={129}
                className="h-16 sm:h-[110px] w-auto shrink-0"
                unoptimized
              />
              <span className="text-xs font-bold uppercase tracking-wide text-center font-mono">
                View our verified
                <br />B Lab profile
              </span>
            </a>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-[oklch(0.24_0.02_172)]">
                A rare score. A rarer climb.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
                <a
                  href="https://www.bcorporation.net/en-us/find-a-b-corp/company/ramp-rate-a-team-inc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2"
                >
                  B Lab verifies
                </a>{" "}
                RampRate&apos;s Overall B Impact Score at{" "}
                <strong className="text-[oklch(0.24_0.02_172)]">115.6</strong>,
                up from{" "}
                <strong className="text-[oklch(0.24_0.02_172)]">84.3</strong> in
                2022. The 31.3-point gain is a{" "}
                <strong className="text-[oklch(0.24_0.02_172)]">
                  37.1% increase
                </strong>
                .
              </p>
              <div className="mt-6 grid grid-cols-3 gap-px bg-[oklch(0.43_0.14_298)]/20 border border-[oklch(0.43_0.14_298)]/20">
                {SCORE_PROOF.map((s) => (
                  <div key={s.value} className="p-3 sm:p-4 bg-white/70">
                    <strong className="block text-[oklch(0.28_0.04_178)] font-display text-lg sm:text-xl">
                      {s.value}
                    </strong>
                    <span className="mt-1 block text-[11px] leading-tight text-[oklch(0.42_0.02_168)] font-body">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
                That is commercial discipline aligned with{" "}
                <a
                  href="https://impactsoul.is/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2 font-semibold"
                >
                  ImpactSoul
                </a>
                : the regenerative test for where our intelligence,
                relationships and future profits go next.
              </p>
              <p className="mt-4 text-[11px] leading-relaxed text-[oklch(0.42_0.02_168)] font-body">
                Rarity is a RampRate calculation from B Lab&apos;s archival
                public company-level data: 7,039 current-certified companies for
                score rank and 2,967 companies with consecutive assessments for
                improvement rate. It is a historical benchmark, not a current
                percentile issued by B Lab.{" "}
                <a
                  href="https://www.bcorporation.net/news/blog/research-fellowship-call-for-proposals-2024/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2"
                >
                  B Lab describes the dataset
                </a>
                .{" "}
                <a
                  href="https://www.kaggle.com/datasets/thedevastator/b-corporation-impact-data"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[oklch(0.43_0.14_298)] hover:text-[oklch(0.53_0.14_298)] underline underline-offset-2"
                >
                  View the archived data mirror
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 text-center bg-[oklch(0.28_0.04_178)]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">
            Bring us the knot. In the first hour, we find the thread.
          </h2>
          <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-body">
            Bring us the crisis, the stalled goal or the opportunity you cannot
            yet frame. In our first conversation, we illuminate what is actually
            holding it in place, identify where leverage lives and decide
            whether we are the right people to move it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md text-sm font-semibold bg-[oklch(0.88_0.08_162)] text-[oklch(0.28_0.04_178)] hover:bg-[oklch(0.94_0.05_162)] transition-all shadow-lg font-body"
            >
              Start With the First Hour
            </Link>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md text-sm font-semibold border-2 border-[oklch(0.88_0.08_162)]/50 text-white hover:bg-white/10 transition-all font-body"
            >
              See How We Work
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
