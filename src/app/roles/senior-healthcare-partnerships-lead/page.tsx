import type { Metadata } from "next";
import PrescreenForm from "@/components/roles/PrescreenForm";
import { SCREENING_BANNER } from "@/lib/roles";

const title =
  "Senior Healthcare Partnerships Lead | Capitated Care, EAP & Employer Health";
const description =
  "A senior fractional role building healthcare partnerships across capitated care, employee assistance programs and employer health in the US.";
const url = "https://ramprate.com/roles/senior-healthcare-partnerships-lead";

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

const responsibilities = [
  "Map and qualify EAPs, health plans, brokers, employers and relevant wellness distribution partners.",
  "Activate credible senior relationships, secure buyer conversations, identify budget owners and validate procurement pathways.",
  "Evaluate employer-sponsored personalized nutrition and prevention pilots, including pricing, distribution, adoption, evidence and privacy requirements.",
  "Design measurable utilization and outcomes pilots, without guaranteeing savings or clinical results.",
  "Work with our healthcare lead and commercial team on business cases, pilot design, partner economics and negotiations.",
  "Maintain a transparent pipeline with owners, next steps, evidence and decision dates.",
  "Bring at least one qualified prospective partner to a documented go/no-go decision during the agreed initial engagement.",
];

const profile = [
  "Demonstrated senior commercial experience in US employer health, EAPs, insurance or benefits distribution.",
  "Capitated healthcare expertise and established executive relationships.",
  "Demonstrated relationships with risk-bearing provider groups, IPAs, ACOs, MSOs, managed care organizations, Medicare Advantage and Medicaid managed care plans.",
  "Understanding of PMPM economics, shared savings, risk-based reimbursement, medical cost reduction and population health.",
  "Existing decision-maker relationships, not simply a large LinkedIn network.",
  "Evidence of funded preventive healthcare pilots, not theoretical knowledge.",
  "Track record of enterprise partnerships or pilots that moved from introduction to funded implementation.",
  "Fluency in employer benefits economics, procurement, clinical evidence boundaries and data privacy.",
  "Ability to identify economic buyers.",
  "Ability to operate independently, collaboratively and with appropriate conflict disclosures.",
];

const engagement = [
  "Proposed fractional or consulting engagement, US market, remote-friendly",
  "US$60 to $100 per hour",
  "Freelance contract, paid through Braintrust",
  "Any transaction participation is set out in the services agreement",
];

const submit = [
  "Your CV",
  "Two anonymized examples of relevant deals",
  "Channels where you have active relationships",
  "Your availability and compensation expectations",
];

const h2 = "mb-3 font-display text-xl font-bold text-ink";
const body = "text-sm leading-relaxed text-ink";
const list = "list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink";

function Section({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section className="mb-8">
      <h2 className={h2}>{heading}</h2>
      <ul className={list}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  );
}

export default function HealthcareRolePage() {
  return (
    <div className="section-light min-h-screen pt-28 pb-20 sm:pt-32">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <aside
          role="note"
          className="mb-8 rounded-lg border-l-4 border-gold bg-warm-bg p-5 text-sm leading-relaxed text-ink sm:p-6"
        >
          <strong className="mb-3 block">{SCREENING_BANNER.heading}</strong>
          <ol className="mb-3 list-decimal space-y-2 pl-5">
            {SCREENING_BANNER.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ol>
          <p>{SCREENING_BANNER.footer}</p>
        </aside>

        <h1 className="mb-4 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-ink">
          {title}
        </h1>
        <p className="mb-8 text-base leading-relaxed text-ink">
          RampRate is building a route to market for personalized nutrition,
          preventive health and evidence-led employee wellbeing. We seek a
          senior operator with established relationships across employee
          assistance programs (EAPs), employer benefits, health plans, benefits
          consultants and self-insured employers. This is a commercial execution
          role, not a lead-list generation assignment.
        </p>

        <Section heading="Engagement and pay" items={engagement} />
        <Section heading="Responsibilities" items={responsibilities} />
        <Section heading="Candidate profile" items={profile} />
        <Section heading="What to send" items={submit} />
        <p className={`${body} mb-8`}>
          Please do not disclose confidential contact details.
        </p>

        <section
          id="apply"
          className="rounded-xl border border-black/10 p-6 sm:p-7"
        >
          <h2 className={h2}>Apply</h2>
          <p className="mb-5 text-sm text-ink-mid">
            Answer both questions first. You can only continue if you meet both
            minimums.
          </p>
          <PrescreenForm
            roleId="ROLE-003"
            applyUrl="mailto:rob@ramprate.com?subject=Senior%20Healthcare%20Partnerships%20Lead"
            ctaLabel="Email your application"
            ctaNote="Send your application to rob@ramprate.com."
          />
        </section>
      </div>
    </div>
  );
}
