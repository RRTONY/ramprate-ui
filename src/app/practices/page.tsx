import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import GuideMission from "@/components/practice/GuideMission";
import JsonLd, { breadcrumbJsonLd } from "@/components/shared/JsonLd";
import { practiceGuide, type PracticeSlug } from "@/lib/practice-guide";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";

const description =
  "Start with your problem. See who each of RampRate's six practices serves, why the work matters, and which team to talk to.";

const FALLBACK_METADATA: Metadata = {
  title: "Who we serve and why",
  description,
  alternates: { canonical: "/practices" },
  openGraph: {
    title: "Who we serve and why",
    description,
    url: "https://ramprate.com/practices",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Who we serve and why",
    description,
    images: ["/og.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageSeo("/practices");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

const problems: { slug: PracticeSlug; problem: string }[] = [
  { slug: "syzygy", problem: "Interest isn’t turning into sales" },
  { slug: "stratum", problem: "Not sure blockchain is the right tool" },
  { slug: "sourcing", problem: "Buying AI, cloud or data center capacity" },
  { slug: "biochain", problem: "Biologics supply you need to document" },
  { slug: "impactsoul", problem: "Funding that has to reach the community" },
  { slug: "torque", problem: "A serious dispute or stalled negotiation" },
];

const eyebrow =
  "font-body text-xs font-semibold tracking-[0.2em] uppercase text-[oklch(0.52_0.12_70)]";

export default function PracticesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          {
            name: "Who we serve and why",
            url: "https://ramprate.com/practices",
          },
        ])}
      />

      <section className="section-warm pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <p className={eyebrow}>Our practices</p>
          <h1 className="font-display mt-4 text-4xl sm:text-6xl font-bold leading-tight text-ink text-balance">
            Who we serve and why
          </h1>
          <p className="font-body mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ink-mid">
            We serve founders, enterprise teams, and community leaders making
            decisions that are expensive to get wrong. Start with the problem
            you recognize.
          </p>
          <nav aria-label="Choose by problem" className="mt-10">
            <ul className="grid gap-3 sm:grid-cols-2">
              {problems.map(({ slug, problem }) => (
                <li key={slug}>
                  <a
                    href={`#${slug}`}
                    className="font-body flex h-full flex-col rounded-xl border border-black/10 bg-white p-5 hover:border-ink/40"
                  >
                    <span className="font-semibold text-ink">{problem}</span>
                    <span className="mt-1 text-sm text-ink-mid">
                      {practiceGuide[slug].name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="section-light py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-16">
          {problems.map(({ slug, problem }) => {
            const p = practiceGuide[slug];
            return (
              <article
                key={slug}
                id={slug}
                aria-labelledby={`${slug}-title`}
                className="scroll-mt-28 grid gap-8 md:grid-cols-2 md:items-center"
              >
                <Image
                  src={`/images/practice-guide/${slug}.webp`}
                  alt={p.alt}
                  width={800}
                  height={533}
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="w-full h-auto rounded-xl"
                />
                <div>
                  <p className={eyebrow}>
                    {p.name} · {p.area}
                  </p>
                  <h2
                    id={`${slug}-title`}
                    className="font-display mt-3 text-2xl sm:text-3xl font-bold text-ink text-balance"
                  >
                    {problem}
                  </h2>
                  <h3 className="font-body mt-5 text-sm font-semibold text-ink">
                    Who it’s for
                  </h3>
                  <p className="font-body mt-1 leading-relaxed text-ink-mid">
                    {p.who}
                  </p>
                  <h3 className="font-body mt-4 text-sm font-semibold text-ink">
                    Why it matters
                  </h3>
                  <p className="font-body mt-1 leading-relaxed text-ink-mid">
                    {p.why}
                  </p>
                  <Link
                    href={p.href}
                    className="font-body mt-6 inline-flex rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white"
                  >
                    Explore {p.name}
                  </Link>
                </div>
              </article>
            );
          })}
          <p className="font-body text-xs text-ink-mid">
            AI-generated editorial still lifes. Not client or facility
            photography.
          </p>
        </div>
      </section>

      <section className="section-warm py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <GuideMission />
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="border-t border-black/20 pt-4">
              <h2 className="font-display text-2xl font-bold text-ink">
                See the work
              </h2>
              <Link
                href="/proof"
                className="font-body mt-3 inline-block font-semibold text-ink underline underline-offset-4"
              >
                View client results
              </Link>
            </div>
            <div className="border-t border-black/20 pt-4">
              <h2 className="font-display text-2xl font-bold text-ink">
                One standard for fees. Not one rate.
              </h2>
              <p className="font-body mt-3 text-ink-mid">
                Practice fees vary by scope and structure. A free audit is not a
                paid mandate. Agree in writing on who pays, the scope and
                acceptance criteria, when fees are due, and which costs are
                separate.
              </p>
              <Link
                href="/howwework"
                className="font-body mt-3 inline-block font-semibold text-ink underline underline-offset-4"
              >
                Read RampRate’s deal model
              </Link>
            </div>
          </div>
          <Link
            href="/contact"
            className="font-body mt-12 inline-flex rounded-md bg-rust px-8 py-4 text-sm font-bold text-white"
          >
            Talk to RampRate
          </Link>
        </div>
      </section>
    </>
  );
}
