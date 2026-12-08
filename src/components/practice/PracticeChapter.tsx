import Image from "next/image";
import Link from "next/link";
import {
  practiceGuide,
  sourcingReading,
  type PracticeSlug,
} from "@/lib/practice-guide";

const readingNotes = [
  "Plan for a power date that slips.",
  "The case for putting community benefit in the deal.",
  "Where the value can land after the rush.",
];

export default function PracticeChapter({ slug }: { slug: PracticeSlug }) {
  const p = practiceGuide[slug];
  const sourcing = slug === "sourcing";
  const scope = sourcing ? p.details.slice(0, 5) : p.details;
  return (
    <>
      <header>
        <p className="eyebrow">{p.area}</p>
        <h3 id={slug + "-title"}>{p.name}</h3>
      </header>
      <figure className="practice-art">
        <Image
          src={"/images/practice-guide/" + slug + ".webp"}
          width={800}
          height={533}
          sizes="(max-width: 760px) 100vw, 52vw"
          alt={p.alt}
        />
        <figcaption>{p.tagline}</figcaption>
      </figure>
      <dl>
        <div>
          <dt>Who we serve</dt>
          <dd>{p.who}</dd>
        </div>
        <div className="practice-why">
          <dt>Why this work matters</dt>
          <dd>{p.why}</dd>
        </div>
        {scope.map(([term, value]) => (
          <div
            key={term}
            className={term === "What counts as impact" ? "result" : undefined}
          >
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <aside
        aria-labelledby={slug + "-cases"}
        className={sourcing ? "use-cases sourcing-brief" : "use-cases"}
      >
        {sourcing && (
          <>
            <h4>Data Center &amp; Conscious Compute</h4>
            {p.details.slice(5).map(([term, value]) => (
              <p key={term}>
                <strong>{term}.</strong> {value}
              </p>
            ))}
          </>
        )}
        <h4 id={slug + "-cases"}>Two use cases</h4>
        <ul aria-labelledby={slug + "-cases"}>
          {p.useCases.map(([title, value]) => (
            <li key={title}>
              <strong>{title}</strong> {value}
            </li>
          ))}
        </ul>
        {sourcing && (
          <>
            <h4 id="sourcing-reading">Read Tony’s articles</h4>
            <ul aria-labelledby="sourcing-reading">
              {sourcingReading.slice(0, 3).map((item, i) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                  <span>{readingNotes[i]}</span>
                </li>
              ))}
            </ul>
            <p className="sourcing-refs">
              <strong>Technical references:</strong>{" "}
              {sourcingReading.slice(3).map((item, i) => (
                <span key={item.href}>
                  {i > 0 && " · "}
                  <a href={item.href}>{item.label}</a>
                </span>
              ))}
            </p>
          </>
        )}
      </aside>
      <Link
        className="text-link"
        href={slug === "biochain" ? "/biochain-sourcing" : p.href}
        aria-label={"Visit the " + p.name + " practice website"}
      >
        {sourcing ? "Visit the Sourcing practice" : "Practice website"}
      </Link>
    </>
  );
}
