import type { Metadata } from "next";
import CopyQuestions from "@/components/roles/CopyQuestions";
import KeyRingArt from "@/components/roles/KeyRingArt";
import PrescreenForm from "@/components/roles/PrescreenForm";
import { KNOCKOUTS } from "@/lib/roles";

const title = "Canadian Payments & Digital Assets Gatekeeper";
const description =
  "A fractional, relationship-led role opening doors in Canadian payments, fintech, digital assets and capital markets.";
const url = "https://ramprate.com/roles/canadian-payments-gatekeeper";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title: `${title} | RampRate`,
    description,
    type: "website",
    url,
    siteName: "RampRate",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | RampRate`,
    description,
    images: ["/og.png"],
  },
};

const values = [
  "Relationships first",
  "Relentless client focus",
  "Urgency with care",
  "Impact is part of the return",
  "Humility",
];

const doors = [
  [
    "Acquirers and processors",
    "Moneris, Global Payments, Nuvei, PayFacto, ISOs",
  ],
  [
    "Merchants",
    "Independent retail and restaurants in BC, Alberta and Ontario",
  ],
  ["Regulated retail", "Operators and their payment partners"],
  [
    "Digital settlement",
    "Stablecoin and digital payment partners registered in Canada",
  ],
  [
    "Capital markets",
    "CFOs, directors, IR professionals, securities and payments lawyers",
  ],
];

const questions = [
  "Who you are and the work you've done in Canadian payments, fintech, digital assets or public-company finance.",
  "The three deals or partnerships you're proudest of, and your role in each.",
  "Five decision-makers you could get a meeting with in the next 30 days, and how you know them.",
  "Why you qualify as a gatekeeper for this space: which doors only you can open.",
  "Your availability, your rate expectations, and any conflicts we should know about.",
  "Your LinkedIn profile and a resume.",
];

const band = "px-4 py-10 sm:px-[5vw] sm:py-16";
const wrap = "mx-auto max-w-3xl";
const h2 =
  "mb-4 font-display text-[clamp(1.5rem,3vw,2rem)] font-bold leading-tight text-ink";
const body = "text-base leading-relaxed text-ink";
const card = "rounded-xl bg-[oklch(0.97_0.004_200)] px-4 py-4 text-ink";
const rule = "border-t border-[oklch(0.91_0.007_210)]";

export default function GatekeeperRolePage() {
  return (
    <div className="section-light pt-16 sm:pt-20">
      <div className={`${band} bg-[oklch(0.97_0.004_200)]`}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14">
          <div>
            <p className="mb-3 font-semibold text-[oklch(0.53_0.21_24)]">
              RampRate · Open role · Fractional
            </p>
            <h1 className="mb-5 font-display text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.08] text-ink">
              {title}
            </h1>
            <p className="mb-3 font-display text-2xl font-bold text-ink sm:text-3xl">
              Open doors. Stay through the deal.
            </p>
            <p className="text-pretty text-lg leading-relaxed text-ink-mid">
              Bring Canadian payments decision-makers to the table, shape
              partnership terms, and stay involved through closing. You&apos;ll
              help a Canadian payments company bring independent shops and
              restaurants onto its platform.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              Fractional contractor. Hourly or retainer, plus performance-based
              pay. Work from anywhere with an established Canadian network.
            </p>
            <p className="mt-5 rounded-md border-l-4 border-gold bg-white px-4 py-3 text-sm leading-relaxed text-ink">
              <strong>Before you apply:</strong> you&apos;ll need at least{" "}
              {KNOCKOUTS.experienceMin} years of hands-on experience and at
              least {KNOCKOUTS.relationshipsMin} years of professional
              relationships in Canadian payments, fintech, digital assets or
              public-company finance.
            </p>
            <a
              href="#apply"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-5 py-3 text-center text-sm font-semibold text-dark hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark"
            >
              Check your eligibility
            </a>
          </div>
          <KeyRingArt />
        </div>
      </div>

      <div className={`${band} ${rule}`}>
        <div className={wrap}>
          <h2 className={h2}>The client</h2>
          <p className={body}>
            Our client is a growth-stage Canadian payments company that is
            publicly listed. It has built a modern point-of-sale and payments
            platform for independent shops and restaurants. The platform is
            designed to lower merchant fees and bring in new kinds of customers,
            and it settles to merchants in Canadian dollars. The company is
            early, and its first merchants are coming on board now. It needs
            people who can open the right doors in Canada. We&apos;ll share the
            client&apos;s name with shortlisted candidates once they&apos;ve
            signed an NDA.
          </p>
        </div>
      </div>

      <div className={`${band} ${rule}`}>
        <div className={wrap}>
          <h2 className={h2}>What a gatekeeper does here</h2>
          <p className={body}>
            A gatekeeper is someone decision-makers already trust. You&apos;ll
            help us reach and win over the people who can move this company
            forward. You&apos;ll make the introductions, help shape the
            partnership terms, and stay involved until the deals close.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {doors.map(([name, who]) => (
              <li key={name} className={`${card} text-sm`}>
                <strong className="block text-base text-[oklch(0.44_0.07_205)]">
                  {name}
                </strong>
                {who}
              </li>
            ))}
          </ul>
          <h2 className={`${h2} mt-10`}>Terms</h2>
          <p className={body}>
            Contractor, fractional. Hourly or retainer, plus performance-based
            pay tied to the revenue and partnerships you help create. You can be
            based anywhere, but you need deep relationships in the Canadian
            market.
          </p>
        </div>
      </div>

      <div className={`${band} ${rule}`}>
        <div className={wrap}>
          <h2 className={h2}>About RampRate</h2>
          <p className={body}>
            RampRate is a B Lab certified advisory firm. For more than 25 years
            we&apos;ve sat at the table for buyers such as Microsoft, eBay,
            Sony, Intel and Nike, and we&apos;ve advised on over $10B in
            infrastructure and technology transactions. We&apos;re principals
            only, with no staffing pyramid. As AI takes over the transactional
            work, we think trusted relationships matter more than ever, so we
            build our work around them.
          </p>
          <div className="mt-4 grid gap-3">
            <div className={card}>
              <strong className="mb-1 block font-display text-lg">
                Our mission
              </strong>
              We help organizations make big technology and infrastructure
              decisions with honest data and the right people in the room, so
              the value is shared fairly between buyers, sellers and the
              communities around them.
            </div>
            <div className={card}>
              <strong className="mb-1 block font-display text-lg">
                Our vision
              </strong>
              A world where access to great infrastructure, capital and payments
              doesn&apos;t depend on how big you are or who you know.
            </div>
            <div className={card}>
              <strong className="mb-2 block font-display text-lg">
                Our values
              </strong>
              <ul className="flex flex-wrap gap-2">
                {values.map((v) => (
                  <li
                    key={v}
                    className="rounded-full border border-[oklch(0.91_0.007_210)] bg-white px-3 py-1.5 text-sm"
                  >
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={`${band} bg-[oklch(0.44_0.07_205)]`}>
        <div className={wrap}>
          <h2 className="mb-4 font-display text-[clamp(1.5rem,3vw,2rem)] font-bold leading-tight text-white">
            When you apply, tell us
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-base leading-relaxed text-white">
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          <CopyQuestions questions={questions} />

          <section
            id="apply"
            aria-labelledby="eligibility-heading"
            className="mt-6 scroll-mt-24 rounded-xl bg-white p-6 sm:p-7"
          >
            <h2 id="eligibility-heading" className={h2}>
              Check your eligibility
            </h2>
            <p className="mb-5 text-sm text-ink-mid">
              Meet both minimums to unlock the link to book 15 minutes with
              Tony.
            </p>
            <PrescreenForm
              roleId="ROLE-002"
              applyUrl="https://calendly.com/tonyg/15-minute-with-friend"
              ctaLabel="Book 15 minutes with Tony"
              ctaNote="Please have your answers, your LinkedIn profile and your resume ready."
            />
          </section>

          <p className="mt-6 text-sm text-white">
            Know someone special? Send them this page. If your referral lands,
            we&apos;ll look after you too.
          </p>
        </div>
      </div>
    </div>
  );
}
