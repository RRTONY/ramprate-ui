import {
  RampRateCertificationLink,
  linkRampRateCertification,
} from "@/components/shared/RampRateCertification";
import Link from "next/link";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";
import JsonLd, {
  serviceJsonLd,
  breadcrumbJsonLd,
  personJsonLd,
} from "@/components/shared/JsonLd";

const TITLE = "Torque | Critical Issue Management | RampRate";
const DESCRIPTION =
  "Torque, from RampRate: we source the specialists and leverage a critical issue requires, whether it's just emerging or already underway.";

const FALLBACK_METADATA: Metadata = {
  // absolute - TITLE already ends in "| RampRate", so a plain string would
  // get the root layout's "%s | RampRate" template applied on top of it.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "critical issue management",
    "specialist sourcing and coordination",
    "equity dispute counsel sourcing",
    "creditor claim counsel sourcing",
    "asset protection specialist sourcing",
    "critical issue coordination",
  ],
  alternates: { canonical: "/torque" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://ramprate.com/torque",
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
  const data = await getPageSeo("/torque");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

// Torque brand board fonts, self-hosted like Space Grotesk in the root layout
// (Netlify builds have failed to fetch from Google Fonts).
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", weight: "100 900", style: "normal" },
    {
      path: "./fonts/fraunces-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-torque-display",
  display: "swap",
});

const figtree = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  variable: "--font-torque-body",
  display: "swap",
});

// The Google Form that holds the acknowledgments and the matter intake.
const CLIENT_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe0lrFLu3-uUy4OzXZ6kbY7TI-r9CYkvREHP6mSKUjz-jwfpg/viewform";

const display = "font-[family-name:var(--font-torque-display)]";
const eyebrowLight =
  "text-xs font-semibold tracking-[0.22em] uppercase text-[oklch(0.48_0.12_43.6)]";
const eyebrowDark =
  "text-xs font-semibold tracking-[0.22em] uppercase text-[oklch(0.762_0.091_47.5)]";
const h2Class = `${display} mt-3 text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1]`;
const primaryButton =
  "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold border-b-[3px] border-[oklch(0.545_0.122_43.6)] transition-opacity hover:opacity-90";

const team = [
  {
    name: "Anthony Greenberg",
    role: "Chief Executive Officer",
    slug: "tony-greenberg",
  },
  {
    name: "Alex Veytsel",
    role: "Chief Strategy Officer",
    slug: "alex-veytsel",
  },
  { name: "Josh Bykowski", role: "General Counsel", slug: "josh-bykowski" },
];

const pillars = [
  {
    n: "01 · Find",
    title: "The right specialists",
    desc: "We source and vet the professionals your matter needs, and negotiate clear terms with them before they start.",
  },
  {
    n: "02 · Coordinate",
    title: "One strategy",
    desc: "Everyone works from the same plan and the same file. You have one point of contact instead of five.",
  },
  {
    n: "03 · Keep you clear",
    title: "What happens next",
    desc: "Every update tells you where things stand, what comes next, and whether anything needs you. Usually, nothing does.",
  },
];

const situations = [
  {
    k: "A",
    title: "You were squeezed out",
    desc: "A partner or co-founder has pushed you out of equity you earned, and the conversation has gone nowhere.",
  },
  {
    k: "B",
    title: "You're owed, and it's stalled",
    desc: "The claim is straightforward and documented. The money just isn't moving.",
  },
  {
    k: "C",
    title: "Something new came to light",
    desc: "New information has surfaced about a matter that was settled or nearly settled, and you need to know what it changes.",
  },
  {
    k: "D",
    title: "You want protection before a dispute",
    desc: "Nothing is wrong yet. You want a steady team watching your position so it stays that way.",
  },
  {
    k: "E",
    title: "Your affairs are tangled",
    desc: "Assets and obligations are spread across entities, advisors and places, and no one has the whole picture.",
  },
];

const steps = [
  {
    title: "Become a client",
    desc: "One short form. First, read and accept our acknowledgments. It takes about two minutes.",
  },
  {
    title: "Tell us the outline",
    desc: "On the same form, a short, high-level summary of your matter. No documents, and nothing you've discussed with your lawyer.",
  },
  {
    title: "We check fit",
    desc: "We run a conflict check and review whether we can help. You'll hear from us within two business days.",
  },
  {
    title: "A written proposal",
    desc: "If it's a fit, you get scope, team and fees in writing. Nothing starts, and no money moves, until you sign.",
  },
];

const boundaries = [
  "Give legal, tax, accounting or investment advice",
  "Do licensed work ourselves, such as investigation",
  "Hold client funds or act as a custodian",
  "Structure securities or investments",
  "Handle criminal defense or immigration matters",
  "Promise or predict any outcome",
];

function TorqueMark({ className }: { className?: string }) {
  return (
    <svg viewBox="26 26 628 558" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M256.5,579.2C150.9,572.3 62.8,498.6 37.6,395.9C25.8,347.7 29.6,288.8 48.0,236.6C82.7,138.3 164.2,64.1 265.5,38.6C312.7,26.8 367.1,26.8 414.5,38.7C523.7,66.0 609.9,150.5 638.9,259.0C645.1,282.5 649.5,313.9 648.8,330.5L648.5,338.5L614.9,338.7L581.3,338.8L580.7,326.7C574.2,198.6 468.3,98.0 340.0,98.0C210.3,98.0 104.3,200.1 99.3,329.7C94.2,462.7 229.1,551.4 347.5,492.9C393.7,470.0 425.7,430.0 438.4,379.1C449.8,333.5 440.9,294.0 412.9,266.1C362.4,215.5 277.0,230.4 246.6,295.1C237.7,313.9 234.3,339.0 239.0,351.2C241.6,358.3 248.2,365.7 255.2,369.5C263.6,374.1 276.5,374.4 285.2,370.2C299.0,363.5 303.9,355.9 305.9,337.7C307.6,323.3 313.3,314.6 325.3,308.3C333.0,304.2 347.0,304.2 354.7,308.3C371.3,317.0 376.8,331.5 372.6,355.7C359.1,433.6 268.1,468.3 206.7,419.0C172.4,391.5 160.6,348.2 173.6,296.9C193.8,216.4 269.7,161.7 352.4,168.0C449.6,175.4 519.7,258.9 511.1,357.0C501.7,463.4 429.0,548.4 326.5,573.0C306.7,577.8 275.9,580.5 256.5,579.2Z"
      />
      <rect
        x="581"
        y="339"
        width="68"
        height="91"
        className="fill-[oklch(0.545_0.122_43.6)]"
      />
    </svg>
  );
}

function BecomeAClient({ tone }: { tone: "light" | "dark" }) {
  return (
    <a
      href={CLIENT_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${primaryButton} ${
        tone === "light"
          ? "bg-[oklch(0.959_0.014_84.6)] text-[oklch(0.283_0.02_180.1)]"
          : "bg-[oklch(0.283_0.02_180.1)] text-[oklch(0.959_0.014_84.6)]"
      }`}
    >
      Become a client
      <span className="sr-only"> (opens a Google Form in a new tab)</span>
    </a>
  );
}

export default function TorquePage() {
  return (
    <main
      className={`${fraunces.variable} ${figtree.variable} font-[family-name:var(--font-torque-body)] bg-[oklch(0.959_0.014_84.6)] text-[oklch(0.283_0.02_180.1)]`}
    >
      <JsonLd
        data={serviceJsonLd({
          name: "RampRate Torque",
          description:
            "Sources, vets, and coordinates the specialists high-stakes matters require - partner and equity disputes, stalled claims, new information, protection before a dispute, and tangled portfolios.",
          url: "https://ramprate.com/torque",
          serviceType: "Critical Issue Management and specialist coordination",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          { name: "Torque", url: "https://ramprate.com/torque" },
        ])}
      />
      {team.map((t) => (
        <JsonLd
          key={t.slug}
          data={personJsonLd({
            name: t.name,
            jobTitle: t.role,
            url: `https://ramprate.com/about#${t.slug}`,
          })}
        />
      ))}

      {/* Hero */}
      <section className="relative overflow-hidden bg-[oklch(0.283_0.02_180.1)] pt-40 pb-20 sm:pt-44 sm:pb-24 text-[oklch(0.959_0.014_84.6)]">
        <TorqueMark className="pointer-events-none absolute -right-24 -bottom-24 hidden w-[520px] text-[oklch(0.959_0.014_84.6)] opacity-[0.06] md:block" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[oklch(0.959_0.014_84.6)]">
              <TorqueMark className="w-8 text-[oklch(0.283_0.02_180.1)]" />
            </span>
            <span className="leading-none">
              <span className={`${display} block text-2xl font-semibold`}>
                Torque
              </span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[0.3em] text-[oklch(0.691_0.052_133.2)]">
                BY RAMPRATE
              </span>
            </span>
          </div>
          <h1
            className={`${display} mt-10 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.04] tracking-tight`}
          >
            We take the weight.
            <span className="block italic font-normal text-[oklch(0.691_0.052_133.2)]">
              You take the afternoon off.
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[oklch(0.959_0.014_84.6)]/85">
            When a matter is stuck, it tends to land on your desk and stay
            there. Torque finds the right specialists, keeps them working to one
            plan, and tells you what happens next, so you don&apos;t have to
            chase anyone.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <BecomeAClient tone="light" />
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-[oklch(0.959_0.014_84.6)]/40 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              How it works
            </a>
          </div>
          <dl className="mt-16 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
            {[
              {
                value: "25 years",
                label: "advising leaders through high-stakes moments",
              },
              { value: "$10B+", label: "in decisions transacted" },
              {
                value: "Certified B Corp",
                label: "verified social and environmental performance",
              },
            ].map((s) => (
              <div key={s.value}>
                <dt className={`${display} text-3xl font-medium`}>
                  {linkRampRateCertification(s.value)}
                </dt>
                <dd className="mt-1 text-sm text-[oklch(0.959_0.014_84.6)]/70">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={eyebrowLight}>What we do</p>
          <h2 className={h2Class}>One plan, one file, one team behind you.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[oklch(0.44_0.013_182.4)]">
            Torque is not a law firm, and we don&apos;t replace your lawyer,
            accountant or investigator. We work alongside them. Our job is to
            make sure the right people are on your matter and pulling the same
            way.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pillars.map((p) => (
              <div
                key={p.n}
                className="rounded-2xl border border-[oklch(0.896_0.024_85.8)] bg-[oklch(0.98_0.009_84.6)] p-7"
              >
                <p className={eyebrowLight}>{p.n}</p>
                <h3 className={`${display} mt-3 text-xl font-medium`}>
                  {p.title}
                </h3>
                <p className="mt-2 leading-relaxed text-[oklch(0.44_0.013_182.4)]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <p className={`${eyebrowLight} mt-20`}>How we sound</p>
          <h2 className={h2Class}>Gentle with you. Firm with them.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <figure className="rounded-2xl border border-[oklch(0.896_0.024_85.8)] bg-[oklch(0.98_0.009_84.6)] p-8">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[oklch(0.476_0.054_137.5)]">
                How we speak to you
              </p>
              <blockquote className={`${display} mt-4 text-xl leading-snug`}>
                &ldquo;We&apos;ve got this. You&apos;ll hear from us Friday, and
                nothing needs your attention before then.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-[oklch(0.44_0.013_182.4)]">
                Warm, plain, unhurried. Always says what happens next.
              </figcaption>
            </figure>
            <figure className="rounded-2xl bg-[oklch(0.283_0.02_180.1)] p-8 text-[oklch(0.959_0.014_84.6)]">
              <p className={eyebrowDark}>How we speak to the other side</p>
              <blockquote className={`${display} mt-4 text-xl leading-snug`}>
                &ldquo;The documents are enclosed. We expect a response by 5
                p.m. on the 14th.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-[oklch(0.959_0.014_84.6)]/75">
                Formal, precise, brief. Firm through preparation, never volume.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Where we help */}
      <section className="bg-[oklch(0.917_0.021_85.9)] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className={eyebrowLight}>Where we help</p>
          <h2 className={h2Class}>Five situations we see most.</h2>
          <ul className="mt-10 divide-y divide-[oklch(0.283_0.02_180.1)]/15 border-y border-[oklch(0.283_0.02_180.1)]/15">
            {situations.map((s) => (
              <li
                key={s.k}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6"
              >
                <span
                  className={`${display} text-2xl text-[oklch(0.476_0.054_137.5)]`}
                  aria-hidden="true"
                >
                  {s.k}
                </span>
                <div>
                  <h3 className={`${display} text-xl font-medium`}>
                    {s.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-[oklch(0.44_0.013_182.4)]">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-32 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={eyebrowLight}>How it works</p>
          <h2 className={h2Class}>
            Four steps, and you always know which one you&apos;re on.
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`border-t-[3px] pt-5 ${
                  i === 0
                    ? "border-[oklch(0.545_0.122_43.6)]"
                    : "border-[oklch(0.691_0.052_133.2)]"
                }`}
              >
                <span
                  className={`${display} text-4xl text-[oklch(0.476_0.054_137.5)]`}
                >
                  {i + 1}
                </span>
                <h3 className={`${display} mt-2 text-lg font-medium`}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[oklch(0.44_0.013_182.4)]">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <BecomeAClient tone="dark" />
          </div>
        </div>
      </section>

      {/* Where we draw the line + B Lab + team */}
      <section className="border-t border-[oklch(0.896_0.024_85.8)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={eyebrowLight}>Where we draw the line</p>
          <h2 className={h2Class}>What Torque doesn&apos;t do.</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {boundaries.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span
                  className="mt-2 h-2.5 w-2.5 shrink-0 bg-[oklch(0.545_0.122_43.6)]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-6 border-t border-[oklch(0.896_0.024_85.8)] pt-10 md:grid-cols-3">
            <div>
              <p className={eyebrowLight}>
                <RampRateCertificationLink />
              </p>
              <h3 className={`${display} mt-3 text-xl font-medium`}>
                Held to a public standard.
              </h3>
            </div>
            <p className="leading-relaxed text-[oklch(0.44_0.013_182.4)] md:col-span-2">
              RampRate A Team, Inc. is a <RampRateCertificationLink />, verified
              for its social and environmental performance, accountability and
              transparency.
            </p>
          </div>

          <div className="mt-16">
            <p className={eyebrowLight}>Who you&apos;ll work with</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {team.map((t) => (
                <Link
                  key={t.slug}
                  href={`/about#${t.slug}`}
                  className="group border-l-[3px] border-[oklch(0.691_0.052_133.2)] pl-4"
                >
                  <span
                    className={`${display} block text-lg font-medium group-hover:underline`}
                  >
                    {t.name}
                  </span>
                  <span className="text-sm text-[oklch(0.44_0.013_182.4)]">
                    {t.role}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[oklch(0.283_0.02_180.1)] px-8 py-14 text-[oklch(0.959_0.014_84.6)] sm:px-14">
          <TorqueMark className="pointer-events-none absolute -top-16 -right-16 w-72 text-[oklch(0.959_0.014_84.6)] opacity-[0.08]" />
          <h2
            className={`${display} relative text-3xl sm:text-4xl font-medium`}
          >
            Ready when you are.
          </h2>
          <p className="relative mt-4 max-w-xl text-lg text-[oklch(0.959_0.014_84.6)]/85">
            One form, about twelve minutes. We&apos;ll take it from there, and
            we&apos;ll tell you what happens next.
          </p>
          <div className="relative mt-8">
            <BecomeAClient tone="light" />
          </div>
          <p className="relative mt-8 max-w-2xl text-sm text-[oklch(0.959_0.014_84.6)]/75">
            Have a court date or deadline? Don&apos;t wait for us. Contact a
            licensed lawyer or your court&apos;s self-help center now.
          </p>
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-xs leading-relaxed text-[oklch(0.44_0.013_182.4)]">
          Torque is a service of RampRate A Team, Inc. RampRate is not a law
          firm, broker-dealer or investment adviser, and nothing on this page is
          legal, financial or investment advice. Contacting Torque, completing
          our forms or speaking with us does not create an attorney-client,
          fiduciary or advisory relationship. Information you share with Torque
          is not protected by attorney-client privilege. Professionals we
          introduce act independently under their own engagement terms. Past
          results do not guarantee future outcomes. Consult a licensed
          professional about your situation.
        </p>
      </section>
    </main>
  );
}
