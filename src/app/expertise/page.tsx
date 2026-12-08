import Link from "next/link";
import Image from "next/image";
import GuideMission from "@/components/practice/GuideMission";
import { practiceGuide, type PracticeSlug } from "@/lib/practice-guide";
import type { Metadata } from "next";
import JsonLd, {
  serviceJsonLd,
  breadcrumbJsonLd,
} from "@/components/shared/JsonLd";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";

const FALLBACK_METADATA: Metadata = {
  title: "Expertise",
  description:
    "Five practices. One mission: transparency, skin in the game, and principals who execute.",
  keywords: [
    "RampRate practices",
    "enterprise IT sourcing",
    "growth strategy advisory",
    "Web3 blockchain advisory",
    "impact consulting",
    "torque",
    "litigation counsel sourcing",
  ],
  alternates: { canonical: "/expertise" },
  openGraph: {
    title: "Expertise",
    description:
      "Five practices. One mission: transparency, skin in the game, and principals who execute.",
    url: "https://ramprate.com/expertise",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expertise",
    description:
      "Five practices. One mission: transparency, skin in the game, and principals who execute.",
    images: ["/og.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageSeo("/expertise");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

// Stats are the proof points already published here; guide copy comes from
// src/lib/practice-guide.ts.
const practices: { slug: PracticeSlug; stats: string[] }[] = [
  {
    slug: "syzygy",
    stats: ["99% Intro-to-Contract", "4+ Year Engagements", "US Market Entry"],
  },
  {
    slug: "stratum",
    stats: ["Token Design", "DAO Governance", "Enterprise Web3"],
  },
  {
    slug: "sourcing",
    stats: ["$10B+ Transacted", "150K+ Data Points", "350+ Suppliers"],
  },
  { slug: "biochain", stats: [] },
  {
    slug: "impactsoul",
    stats: ["B Lab certified", "$3M+ Grants", "Regenerative Focus"],
  },
  {
    slug: "torque",
    stats: ["25 Years", "$10B+ Transacted", "B Lab certified"],
  },
];

const impactMeasures = [
  [
    "Client value",
    "Compare actual savings, reliability, or realized revenue with an agreed baseline.",
  ],
  [
    "Human agency",
    "Name the human decision owner and show whether people affected can raise a concern and get a response.",
  ],
  [
    "Wider effects",
    "Identify which community, workforce, or resource benefited, and who may have borne a cost.",
  ],
];

const values = [
  ["Earn trust.", "Keep commitments or renegotiate early."],
  ["Prove the impact.", "Report outcomes, not activity."],
  ["Stay through execution.", "Own the handoff and follow through."],
  ["Be transparent.", "Disclose who pays and flag material trade-offs."],
  ["Build with people.", "Give those affected a meaningful say."],
];

export default function ExpertisePage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "RampRate Advisory Practices",
          description:
            "Enterprise IT sourcing, growth strategy, Web3 advisory, impact consulting, and litigation counsel sourcing (Torque) - independent advisory with transparency, skin in the game, and principals who execute.",
          url: "https://ramprate.com/expertise",
          serviceType: "IT and business advisory",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          { name: "Expertise", url: "https://ramprate.com/expertise" },
        ])}
      />
      {/* Hero */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden bg-[linear-gradient(135deg,oklch(0.14_0.01_250)_0%,oklch(0.18_0.02_260)_50%,oklch(0.14_0.01_250)_100%)]">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          {/* Label */}
          <div className="mb-6">
            <span className="font-body inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.6_0.2_280)]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
                Our Practices
              </span>
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white max-w-4xl">
            Six Practices. <span className="text-amber">One Mission.</span>
          </h1>

          <p className="font-body mt-6 text-base sm:text-lg leading-relaxed max-w-2xl text-white/70">
            We serve founders, enterprise teams, and community leaders making
            decisions that are expensive to get wrong. We help them see the
            trade-offs, act with confidence, and show what changed for the
            people affected.
          </p>
        </div>
      </section>

      <section className="section-light py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <GuideMission />
        </div>
      </section>

      {/* Practice Cards */}
      <section className="section-warm py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            Start with the problem.
          </h2>
          <p className="font-body mt-4 max-w-2xl text-ink-mid">
            See who each practice serves, what&rsquo;s at stake, and how to
            judge the result.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {practices.map(({ slug, stats }) => {
              const p = practiceGuide[slug];
              return (
                <article
                  key={slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white"
                >
                  <Image
                    src={`/images/practice-guide/${slug}.webp`}
                    alt={p.alt}
                    width={800}
                    height={533}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="w-full h-auto"
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-[oklch(0.52_0.12_70)]">
                      {p.area}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-bold text-ink">
                      {p.name}
                    </h3>
                    <p className="font-body mt-4 leading-relaxed text-ink">
                      {p.who}
                    </p>
                    <p className="font-body mt-3 text-sm leading-relaxed text-ink-mid">
                      {p.why}
                    </p>
                    {stats.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {stats.map((stat) => (
                          <li
                            key={stat}
                            className="font-mono rounded-full border border-black/10 px-3 py-1.5 text-xs text-ink"
                          >
                            {stat}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="font-body mt-auto flex flex-wrap gap-4 pt-6 text-sm font-semibold">
                      <Link
                        href={p.href}
                        className="rounded-md bg-ink px-5 py-3 text-white"
                      >
                        Explore {p.name}
                      </Link>
                      <Link
                        href={`${p.href}#practice-guide`}
                        className="py-3 text-ink underline underline-offset-4"
                      >
                        Deliverables, impact and fees
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="font-body mt-6 text-xs text-ink-mid">
            AI-generated editorial still lifes. Not client or facility
            photography.
          </p>
        </div>
      </section>

      <section className="section-light py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            Show what changed. Say who benefited.
          </h2>
          <p className="font-body mt-4 text-ink-mid">
            As machines become more capable, people remain responsible for what
            they delegate and what follows. The measure is the outcome,
            including the trade-offs.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {impactMeasures.map(([title, text]) => (
              <div key={title} className="border-t border-black/20 pt-4">
                <h3 className="font-display text-lg font-bold text-ink">
                  {title}
                </h3>
                <p className="font-body mt-2 text-sm leading-relaxed text-ink-mid">
                  {text}
                </p>
              </div>
            ))}
          </div>
          <p className="font-body mt-6 text-sm text-ink-mid">
            The evidence: beneficiary, baseline, target, actual result, source,
            date, accountable owner, and trade-off. No evidence is not the same
            as no impact.
          </p>

          <h2 className="font-display mt-16 text-2xl font-bold text-ink">
            Five values, in practice
          </h2>
          <ul className="font-body mt-4 space-y-2 text-ink-mid">
            {values.map(([title, text]) => (
              <li key={title}>
                <strong className="text-ink">{title}</strong> {text}
              </li>
            ))}
          </ul>

          <h2 className="font-display mt-16 text-2xl font-bold text-ink">
            One standard for fees. Not one rate.
          </h2>
          <p className="font-body mt-4 text-ink-mid">
            Practice fees vary by scope and structure. A free audit is not a
            paid mandate. Agree in writing on who pays, the scope and acceptance
            criteria, when fees are due, and which costs are separate.
          </p>
          <Link
            href="/howwework"
            className="font-body mt-4 inline-block font-semibold text-ink underline underline-offset-4"
          >
            Read RampRate&rsquo;s deal model
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0a0f1a]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            Not Sure Which Practice Fits?
          </h2>
          <p className="font-body mb-10 max-w-xl mx-auto text-white/60">
            Tell us what&apos;s broken. We&apos;ll figure out which team - or
            combination - gets it done.
          </p>
          <Link
            href="/contact"
            className="font-body inline-flex items-center gap-2 px-8 py-4 rounded-md text-sm font-bold transition-all hover:brightness-110 bg-amber text-[oklch(0.15_0.02_75)]"
            style={{
              boxShadow:
                "0 8px 32px color-mix(in oklch, oklch(0.82 0.15 75) 20%, transparent)",
            }}
          >
            Tell Us What&apos;s Broken
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
