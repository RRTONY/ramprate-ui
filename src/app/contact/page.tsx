import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { sanityFetch } from "@/lib/sanity/client";
import { siteSettingsQuery } from "@/lib/sanity/queries";
import { toTelHref } from "@/lib/utils";
import ContactForm from "@/components/sections/ContactForm";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";
import JsonLd, { breadcrumbJsonLd } from "@/components/shared/JsonLd";

const FALLBACK_METADATA: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with RampRate. The first conversation is always free.",
  keywords: [
    "contact RampRate",
    "IT sourcing advisory contact",
    "enterprise advisory engagement",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact",
    description:
      "Start a conversation with RampRate. The first conversation is always free.",
    url: "https://ramprate.com/contact",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact",
    description:
      "Start a conversation with RampRate. The first conversation is always free.",
    images: ["/og.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageSeo("/contact");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

const B_CORP_PROFILE =
  "https://www.bcorporation.net/en-us/find-a-b-corp/company/ramp-rate-a-team-inc/";

export default async function ContactPage() {
  const settings = await sanityFetch<{ phone?: string; email?: string }>({
    query: siteSettingsQuery,
    tags: ["siteSettings"],
    revalidate: 60,
  });

  const phone = settings?.phone || "+1(909)235-9945";
  const email = settings?.email || "hello@ramprate.com";

  return (
    <div className="bg-ed-ivory text-ed-ink [color-scheme:only_light]">
      <meta name="color-scheme" content="only light" />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          { name: "Contact", url: "https://ramprate.com/contact" },
        ])}
      />

      <section className="pt-28 pb-9 sm:pt-32 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <span className="font-body text-sm font-semibold tracking-[0.18em] uppercase text-ed-forest">
            Contact
          </span>
          <h1 className="font-display mt-4 max-w-3xl text-balance text-[clamp(2.25rem,6vw,4rem)] font-bold leading-[1.08] tracking-tight">
            Bring us the one you’ve been avoiding.
          </h1>
          <p className="font-body mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ed-muted sm:text-xl">
            The renewal nobody read twice. The partner who stopped returning
            calls. We’ve spent 25 years walking into rooms like that, and we
            stay until both sides can live with the outcome. A principal answers
            within 24 hours.
          </p>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm email={email} />
            <p className="font-body mt-5 text-sm text-ed-muted">
              Supplier or vendor?{" "}
              <Link
                href="/biochain/supplier-intake"
                className="font-semibold text-ed-forest underline underline-offset-4"
              >
                Apply to work with BioChain
              </Link>
            </p>
          </div>

          <aside
            className="space-y-6 lg:col-span-5"
            aria-label="Why RampRate and other ways to reach us"
          >
            <div className="rounded-2xl bg-ed-forest p-6 text-white sm:p-8">
              <h2 className="font-display text-2xl font-bold text-balance">
                Decades of relationships that AI will NEVER have.
              </h2>
              <p className="font-body mt-3 text-base leading-relaxed text-white/90">
                The other side of your table has probably met us before. That
                trust took 25 years to build, and it’s why they pick up.
              </p>
            </div>
            <div className="rounded-2xl border border-ed-line bg-white p-6 sm:p-8">
              <h2 className="font-mono text-3xl font-semibold text-ed-forest">
                16 years
              </h2>
              <p className="font-body mt-2 leading-relaxed text-ed-ink">
                of work with Phil Wiser’s&nbsp;companies.
              </p>
              <blockquote className="font-body mt-3 text-sm leading-relaxed text-ed-muted">
                “They saved us millions, created agility and new budget out of
                thin air with each&nbsp;engagement.”
              </blockquote>
              <p className="font-body mt-2 text-sm text-ed-muted">
                <a
                  href="https://www.linkedin.com/in/philwiser"
                  className="font-semibold text-ed-forest underline underline-offset-4"
                >
                  Phil Wiser
                </a>{" "}
                · Former CTO at Paramount, Hearst, and Sony Corporation
                of&nbsp;America
              </p>
            </div>
            <div className="rounded-2xl border border-ed-line bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold">
                Or reach us directly
              </h2>
              <address className="font-body mt-4 grid gap-3 not-italic">
                <a
                  href={`mailto:${email}`}
                  className="text-ed-ink underline underline-offset-4 [overflow-wrap:anywhere]"
                >
                  {email}
                </a>
                <a
                  href={`tel:${toTelHref(phone)}`}
                  className="text-ed-ink underline underline-offset-4"
                >
                  {phone}
                </a>
              </address>
              <p className="font-body mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ed-muted">
                <a
                  href={B_CORP_PROFILE}
                  className="inline-flex items-center gap-2 font-semibold text-ed-forest underline underline-offset-4"
                >
                  <Image
                    src="/b-lab-certified.svg"
                    alt=""
                    width={20}
                    height={29}
                    unoptimized
                  />
                  Certified B Corp
                </a>
                <span>· Independent since 2000</span>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
