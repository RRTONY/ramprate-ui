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
    work: "Start with the last sale that stalled. We help identify the person who controls the budget, test the offer and work out what would get that person to sign.",
    impact: "Your first customer gets a product that actually fits.",
    start: "Tell us who you wish was already a customer.",
  },
  {
    slug: "sourcing",
    problem: "Your capacity is quoted. Is the power date firm?",
    work: "We benchmark AI, cloud, and data-center deals against real contracts. Then we help you decide whether to build, lease, or colocate and negotiate terms you can enforce.",
    impact:
      "The people who depend on that capacity get a delivery date they can plan around.",
    start: "Show us the deal you’re about to sign.",
  },
  {
    slug: "stratum",
    problem: "Who can change the rules once the system is live?",
    work: "Decide who can change a fee, pause activity or approve an upgrade. Then decide whether a shared ledger gives those parties the rights they need.",
    impact: "The people who use the system get a clearer say in how it works.",
    start: "Describe what you want the blockchain to solve.",
  },
  {
    slug: "biochain",
    problem: "Can your quality team stand behind this shipment?",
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
    problem: "A dispute has a clock. Get the record in order.",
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
          <h1 className="max-[375px]:text-[clamp(1.9rem,8vw,2.25rem)] font-display mt-4 max-w-3xl text-balance text-[clamp(2.05rem,7vw,4.75rem)] font-bold leading-[1.05]">
            Six practices.
            <br />
            One&nbsp;phone&nbsp;number.
          </h1>
          <p className="font-body mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ed-muted sm:text-xl">
            {keepEnding(
              "Bring the decision, the deadline, and who has to live with the result. Below is where our teams can help and what we ask to see first.",
            )}
          </p>
          <p className="font-body mt-4 max-w-2xl text-sm text-ed-muted">
            RampRate was founded in 2000.{" "}
            <a
              href="https://www.bcorporation.net/en-us/find-a-b-corp/company/ramp-rate-a-team-inc/"
              className="font-semibold text-ed-forest underline underline-offset-4"
            >
              B Lab lists our B Impact Score at 115.6.
            </a>{" "}
            <Link
              href="/proof"
              className="font-semibold text-ed-forest underline underline-offset-4"
            >
              See what clients asked us to do.
            </Link>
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
