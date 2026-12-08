import type { Metadata } from "next";
import JsonLd, {
  serviceJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/shared/JsonLd";
import { pressingQuestions } from "./pressing-questions";
import { testimonials } from "./testimonials";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";
import OnlyAtPath from "@/components/practice/OnlyAtPath";
import PracticeGuideSection from "@/components/practice/PracticeGuideSection";

const FALLBACK_METADATA: Metadata = {
  // Plain string, no hardcoded "RampRate" suffix - the root layout's
  // template ("%s | RampRate") already adds it once. Using `title.absolute`
  // here instead would fix this segment's own title but breaks template
  // inheritance for child routes under /sourcing that rely on it (verified
  // via a real build: /sourcing/process lost its "| RampRate" suffix
  // entirely when this was `absolute`) - a plain string is the safe fix.
  title: "RampRate Advisory — Enterprise IT Infrastructure Consulting",
  description:
    "RampRate Advisory: independent enterprise technology advisory for data center, cloud, and GPU compute decisions. We benchmark pricing and negotiate SLAs to cut infrastructure spend.",
  keywords: [
    "Enterprise Technology Advisory",
    "RampRate Advisory",
    "IT Infrastructure Consulting",
    "Digital Infrastructure Advisory",
    "Infrastructure Advisory Services",
    "Data Center Consultant",
    "Strategic Sourcing Consulting",
    "IT Infrastructure Consulting Services",
  ],
  alternates: { canonical: "/sourcing" },
  openGraph: {
    title:
      "RampRate Advisory — Enterprise IT Infrastructure Consulting | RampRate",
    description:
      "RampRate Advisory: independent enterprise technology advisory for data center, cloud, and GPU compute decisions. We benchmark pricing and negotiate SLAs to cut infrastructure spend.",
    url: "https://ramprate.com/sourcing",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "RampRate Advisory — Enterprise IT Infrastructure Consulting | RampRate",
    description:
      "RampRate Advisory: independent enterprise technology advisory for data center, cloud, and GPU compute decisions. We benchmark pricing and negotiate SLAs to cut infrastructure spend.",
    images: ["/og.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageSeo("/sourcing");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

export default function SourcingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "RampRate Advisory — Enterprise IT Infrastructure Consulting",
          description:
            "Independent enterprise technology advisory for data center, cloud, GPU compute, and network - benchmarking pricing, negotiating SLAs, and reducing enterprise technology spend.",
          url: "https://ramprate.com/sourcing",
          serviceType: "IT infrastructure advisory services",
          reviews: testimonials.map((t) => ({
            author: t.name,
            reviewBody: t.quote,
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          { name: "Advisory", url: "https://ramprate.com/sourcing" },
        ])}
      />
      <JsonLd
        data={faqJsonLd(
          pressingQuestions.map((q) => ({
            question: q.question,
            answer: q.context,
          })),
        )}
      />
      {children}
      <OnlyAtPath path="/sourcing">
        <PracticeGuideSection slug="sourcing" />
      </OnlyAtPath>
    </>
  );
}
