import Image from "next/image";
import Link from "next/link";
import {
  practiceGuide,
  sourcingReading,
  type PracticeSlug,
} from "@/lib/practice-guide";

const eyebrow =
  "font-body text-xs font-semibold tracking-[0.2em] uppercase text-[oklch(0.52_0.12_70)]";

export default function PracticeGuideSection({ slug }: { slug: PracticeSlug }) {
  const p = practiceGuide[slug];

  return (
    <section
      id="practice-guide"
      aria-labelledby="practice-guide-title"
      className="section-light scroll-mt-32 py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <p className={eyebrow}>Practice guide · {p.area}</p>
        <h2
          id="practice-guide-title"
          className="font-display mt-4 text-3xl sm:text-4xl font-bold text-ink text-balance"
        >
          {p.tagline}
        </h2>
        <figure className="mt-8">
          <Image
            src={`/images/practice-guide/${p.slug}.webp`}
            alt={p.alt}
            width={800}
            height={533}
            sizes="(max-width: 1024px) 100vw, 960px"
            className="w-full h-auto rounded-xl"
          />
          <figcaption className="font-body mt-2 text-xs text-ink-mid">
            AI-generated editorial still life. Not client or facility
            photography.
          </figcaption>
        </figure>

        <dl className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {[
            ["Who we serve", p.who],
            ["Why this work matters", p.why],
            ...p.details,
          ].map(([term, text]) => (
            <div
              key={term}
              className="grid gap-2 py-6 md:grid-cols-[14rem_1fr]"
            >
              <dt className="font-display text-lg font-bold text-ink">
                {term}
              </dt>
              <dd className="font-body text-base leading-relaxed text-ink-mid">
                {text}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="font-display mt-12 text-2xl font-bold text-ink">
          Two use cases
        </h3>
        <p className="font-body mt-2 text-sm text-ink-mid">
          Illustrative scenarios, not client case studies.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {p.useCases.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-black/10 p-6">
              <h4 className="font-display text-lg font-bold text-ink">
                {title}
              </h4>
              <p className="font-body mt-2 text-sm leading-relaxed text-ink-mid">
                {text}
              </p>
            </div>
          ))}
        </div>

        {slug === "sourcing" && (
          <>
            <h3 className="font-display mt-12 text-2xl font-bold text-ink">
              Further reading
            </h3>
            <ul className="font-body mt-4 space-y-3">
              {sourcingReading.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="font-body mt-12 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex px-6 py-3 rounded-md text-sm font-semibold bg-ink text-white"
          >
            Start a conversation
          </Link>
          <Link
            href="/expertise"
            className="inline-flex px-6 py-3 rounded-md text-sm font-semibold border border-ink/30 text-ink"
          >
            Compare all six practices
          </Link>
        </div>
      </div>
    </section>
  );
}
