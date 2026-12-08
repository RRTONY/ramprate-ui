import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PracticeChapter from "@/components/practice/PracticeChapter";
import PracticeGuideFinder from "@/components/practice/PracticeGuideFinder";
import "@/components/practice/editorial.css";
import JsonLd, { breadcrumbJsonLd } from "@/components/shared/JsonLd";
import { mission, vision } from "@/lib/practice-guide";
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
      <div className="rr-practice-guide">
        <a className="skip" href="#guide-main">
          Skip to content
        </a>
        <header className="mast">
          <div className="wrap mast-inner">
            <Link
              className="wordmark"
              href="/"
              aria-label="RampRate main website"
            >
              <Image
                src="/images/practice-guide/ramprate-logo.png"
                alt="RampRate"
                width={1161}
                height={338}
                sizes="160px"
              />
            </Link>
            <nav aria-label="Guide sections">
              <a href="#practices">Practices</a>
              <a href="#impact">Impact</a>
              <a href="#fees">Fees</a>
            </nav>
          </div>
        </header>
        <div id="guide-main" tabIndex={-1}>
          <section className="hero" aria-labelledby="title">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">The RampRate practice guide</p>
                <h1 id="title">
                  Who we serve{" "}
                  <span className="title-accent">
                    and why
                    <span className="hero-caret" aria-hidden="true" />
                  </span>
                </h1>
                <p className="hero-lead">
                  We serve founders, enterprise teams, and community leaders
                  making decisions that are expensive to get wrong. We help them
                  see the trade-offs, act with confidence, and show what changed
                  for the people affected.
                </p>
                <a className="button" href="#practices">
                  Find your practice
                </a>
              </div>
              <figure className="hero-art">
                <Image
                  src="/images/practice-guide/bridge.webp"
                  width={1120}
                  height={747}
                  sizes="(max-width: 760px) 100vw, 49vw"
                  alt="A silver service bell on a small bridge between two stacks of business reports."
                  preload
                />
                <figcaption>
                  A strategy is a bridge. The work is getting across.
                </figcaption>
              </figure>
            </div>
          </section>
          <section className="band" aria-label="Mission and vision">
            <div className="wrap mission">
              <div>
                <p className="eyebrow">Our mission</p>
                <p>{mission}</p>
              </div>
              <div>
                <p className="eyebrow">Our vision</p>
                <p>{vision}</p>
              </div>
            </div>
          </section>
          <section
            className="section wrap"
            id="practices"
            aria-labelledby="practices-title"
          >
            <header className="section-intro">
              <p className="eyebrow">The directory</p>
              <h2 id="practices-title">Start with the problem.</h2>
              <p>
                See who each practice serves, what’s at stake, and how to judge
                the result. The use cases are illustrative scenarios, not client
                case studies.
              </p>
            </header>
            <PracticeGuideFinder
              chapters={{
                syzygy: <PracticeChapter slug="syzygy" />,
                stratum: <PracticeChapter slug="stratum" />,
                sourcing: <PracticeChapter slug="sourcing" />,
                biochain: <PracticeChapter slug="biochain" />,
                impactsoul: <PracticeChapter slug="impactsoul" />,
                torque: <PracticeChapter slug="torque" />,
              }}
            />
          </section>
          <section
            className="band impact-band"
            id="impact"
            aria-labelledby="impact-title"
          >
            <div className="wrap section">
              <header className="section-intro">
                <p className="eyebrow">Impact in clear sight</p>
                <h2 id="impact-title">
                  Show what changed.
                  <br />
                  Say who benefited.
                </h2>
                <p>
                  As machines become more capable, people remain responsible for
                  what they delegate and what follows. The measure is the
                  outcome, including the trade-offs.
                </p>
              </header>
              <ol className="measures">
                <li>
                  <svg aria-hidden="true" viewBox="0 0 32 32">
                    <circle cx="16" cy="16" r="12" />
                    <circle cx="16" cy="16" r="7" />
                    <circle cx="16" cy="16" r="2" />
                  </svg>
                  <h3>Client value</h3>
                  <p>
                    Compare actual savings, reliability, or realized revenue
                    with an agreed baseline.
                  </p>
                </li>
                <li>
                  <svg aria-hidden="true" viewBox="0 0 32 32">
                    <path d="M5 5h22v17H15l-7 5v-5H5zM10 11h12m-12 5h9" />
                  </svg>
                  <h3>Human agency</h3>
                  <p>
                    Name the human decision owner and show whether people
                    affected can raise a concern and get a response.
                  </p>
                </li>
                <li>
                  <svg aria-hidden="true" viewBox="0 0 32 32">
                    <path d="M4 23c8 0 11-14 24-14M4 16c8 0 11-7 24-7M4 9h24M4 23h24m0-7c-8 0-11 7-24 7" />
                  </svg>
                  <h3>Wider effects</h3>
                  <p>
                    Identify which community, workforce, or resource benefited,
                    and who may have borne a cost.
                  </p>
                </li>
              </ol>
              <p className="proof-note">
                <strong>The evidence:</strong> beneficiary, baseline, target,
                actual result, source, date, accountable owner, and trade-off.
                No evidence is not the same as no impact.
              </p>
              <div className="values">
                <h3>Five values, in practice</h3>
                <ul>
                  <li>
                    <strong>Earn trust.</strong> Keep commitments or renegotiate
                    early.
                  </li>
                  <li>
                    <strong>Prove the impact.</strong> Report outcomes, not
                    activity.
                  </li>
                  <li>
                    <strong>Stay through execution.</strong> Own the handoff and
                    follow through.
                  </li>
                  <li>
                    <strong>Be transparent.</strong> Disclose who pays and flag
                    material trade-offs.
                  </li>
                  <li>
                    <strong>Build with people.</strong> Give those affected a
                    meaningful say.
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section
            className="section wrap fee-section"
            id="fees"
            aria-labelledby="fees-title"
          >
            <div className="section-intro">
              <p className="eyebrow">Engagement terms</p>
              <h2 id="fees-title">One standard for fees. Not one rate.</h2>
              <p>
                Practice fees vary by scope and structure. A free audit is not a
                paid mandate. Agree in writing on who pays, the scope and
                acceptance criteria, when fees are due, and which costs are
                separate.
              </p>
            </div>
            <Link className="text-link" href="/howwework">
              Read RampRate’s deal model
            </Link>
            <div className="contact">
              <div>
                <h3>Where relationships become revenue.</h3>
                <p>
                  Start with the decision you need to make and what a good
                  outcome would look like.
                </p>
              </div>
              <Link className="button" href="/contact">
                Talk to RampRate
              </Link>
            </div>
          </section>
        </div>
        <footer className="mast">
          <div className="wrap footer-inner">
            <Link
              className="wordmark"
              href="/"
              aria-label="RampRate main website"
            >
              <Image
                src="/images/practice-guide/ramprate-logo.png"
                width={1161}
                height={338}
                alt="RampRate"
                sizes="160px"
              />
            </Link>
            <p className="art-credit">
              AI-generated editorial still lifes. Not client or facility
              photography.
            </p>
            <div className="guide-extra-links">
              <Link href="/values">Founding principles</Link>
              <Link href="/proof">Client results</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
