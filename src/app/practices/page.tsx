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

const stories: {
  slug: PracticeSlug;
  problem: string;
  work: string;
  impact: string;
  start: string;
}[] = [
  {
    slug: "syzygy",
    problem: "Everyone loves your pitch. Nobody’s signing.",
    work: "Find where demand is real before you spend another quarter guessing. We test the offer, qualify introductions, and help turn promising calls into buying decisions.",
    impact: "Your first customer gets a product that actually fits.",
    start: "Tell us who you wish was already a customer.",
  },
  {
    slug: "sourcing",
    problem: "The cheapest capacity is the one that shows up on time.",
    work: "We benchmark AI, cloud, and data-center deals against real contracts. Then we help you decide whether to build, lease, or colocate and negotiate terms you can enforce.",
    impact:
      "The people who depend on that capacity get a delivery date they can plan around.",
    start: "Show us the deal you’re about to sign.",
  },
  {
    slug: "stratum",
    problem: "Sometimes the right blockchain is a spreadsheet.",
    work: "We test where a shared ledger helps and where a simpler tool wins. If decentralization earns its keep, we help design the governance and test it before rollout.",
    impact: "The people who use the system get a clearer say in how it works.",
    start: "Describe what you want the blockchain to solve.",
  },
  {
    slug: "biochain",
    problem: "A low price doesn’t help when the paperwork fails the audit.",
    work: "We help healthcare purchasing and quality teams check suppliers, provenance, and documentation. Clinical and regulatory decisions stay with qualified professionals.",
    impact: "The quality team has a sourcing record it can stand behind.",
    start: "Name the supplier you’re least sure about.",
  },
  {
    slug: "impactsoul",
    problem: "The money arrived. Can the community see it?",
    work: "We help nonprofits, communities, and cultural stewards design funding and partnerships that let the people they serve shape decisions and see where the money goes.",
    impact: "The community gets a seat when decisions are made.",
    start: "Tell us who the money is meant to reach.",
  },
  {
    slug: "torque",
    problem:
      "It’s a fight now. Let’s get organized before the other side does.",
    work: "We organize the record, deadlines, and specialist handoffs so leaders can make a decision while there’s still room to move. Licensed counsel leads the legal work.",
    impact:
      "The people responsible for the next decision can work from the same facts.",
    start: "Tell us what happened, in your own words.",
  },
];

const eyebrow =
  "font-body text-xs font-semibold tracking-[0.18em] uppercase text-ed-forest";

function keepEnding(copy: string) {
  return copy.replace(/(\S+) (\S+)$/, "$1\u00a0$2");
}

export default function PracticesPage() {
  return (
    <div className="bg-ed-ivory text-ed-ink [color-scheme:only_light]">
      <meta name="color-scheme" content="only light" />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          {
            name: "Who we serve and why",
            url: "https://ramprate.com/practices",
          },
        ])}
      />
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-14">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className={eyebrow}>Our practices</p>
          <h1 className="font-display mt-4 max-w-3xl text-balance text-[clamp(2.05rem,7vw,4.75rem)] font-bold leading-[1.05]">
            Six practices. One&nbsp;phone&nbsp;number.
          </h1>
          <p className="font-body mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ed-muted sm:text-xl">
            {keepEnding(
              "Every practice runs on the same senior team and the same stubborn idea: a deal only works if both sides would sign it again. Start with the problem. We’ll figure out which practice it lives in.",
            )}
          </p>
          <nav aria-label="Find your practice by problem" className="mt-10">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {stories.map(({ slug, problem }, index) => (
                <li key={slug} className="border-t border-ed-line">
                  <a
                    href={`#${slug}`}
                    className="group flex min-h-20 items-start gap-4 py-4 text-ed-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ed-forest"
                  >
                    <span
                      className="font-mono pt-0.5 text-sm text-ed-forest"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="font-body block text-balance font-semibold leading-snug group-hover:underline">
                        {keepEnding(problem)}
                      </span>
                      <span className="font-body mt-1 block text-sm text-ed-forest">
                        {practiceGuide[slug].name}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section aria-label="How each practice helps" className="pb-10 sm:pb-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {stories.map(({ slug, problem, work, impact, start }, index) => {
            const practice = practiceGuide[slug];
            return (
              <article
                key={slug}
                id={slug}
                aria-labelledby={`${slug}-title`}
                className="grid scroll-mt-24 gap-3 border-t border-ed-line py-9 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-7 sm:py-11"
              >
                <p
                  className="font-mono text-2xl leading-none text-ed-forest sm:pt-1 sm:text-3xl"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="min-w-0 max-w-2xl">
                  <p className={eyebrow}>{practice.name}</p>
                  <h2
                    id={`${slug}-title`}
                    className="font-display mt-2 text-balance text-3xl font-bold leading-tight sm:text-4xl"
                  >
                    {keepEnding(problem)}
                  </h2>
                  <p className="font-body mt-4 text-pretty text-base leading-relaxed text-ed-muted sm:text-lg">
                    {keepEnding(work)}
                  </p>
                  <p className="font-body mt-4 text-pretty leading-relaxed text-ed-muted">
                    <strong className="text-ed-ink">Who else wins:</strong>{" "}
                    {keepEnding(impact)}
                  </p>
                  <p className="font-body mt-3 text-pretty leading-relaxed text-ed-muted">
                    <strong className="text-ed-ink">Start here:</strong>{" "}
                    {keepEnding(start)}
                  </p>
                  <Link
                    href={practice.href}
                    className="font-body mt-2 inline-flex min-h-11 items-center font-semibold text-ed-forest underline underline-offset-4"
                  >
                    Explore {practice.name}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-ed-line py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="[&_h2]:text-balance [&_p]:text-pretty">
            <GuideMission />
          </div>
          <div className="mt-8 border-t border-ed-line pt-7">
            <h2 className="font-display text-balance text-3xl font-bold">
              Bring us the one you’ve been&nbsp;avoiding.
            </h2>
            <p className="font-body mt-3 max-w-xl text-pretty leading-relaxed text-ed-muted">
              {keepEnding(
                "One sentence is enough to start. Nothing begins until we agree on the work and fees in writing.",
              )}
            </p>
            <Link
              href="/contact"
              className="font-body mt-5 inline-flex min-h-12 items-center rounded-md bg-ed-forest px-6 py-3 font-semibold text-white hover:bg-ed-forest-dark"
            >
              Talk to a&nbsp;principal
            </Link>
            <p className="font-body mt-3 text-sm text-ed-muted">
              <Link href="/proof" className="underline underline-offset-4">
                View client results
              </Link>{" "}
              ·{" "}
              <Link href="/howwework" className="underline underline-offset-4">
                How we work
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
