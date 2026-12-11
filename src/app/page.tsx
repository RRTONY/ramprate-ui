import type { Metadata } from "next";
import HomeContent from "@/components/home/HomeContent";
import { getPageSeo, withSeoOverrides } from "@/lib/sanity/seo";

export const revalidate = 60;

const HOME_TITLE = "RampRate | Technology. Capital. Intelligence. Human Impact.";
const HOME_DESCRIPTION =
  "Certified B Corp. Global advisory firm at the intersection of AI infrastructure, enterprise sourcing, capital, growth and human impact. Turning complexity into opportunity.";

const FALLBACK_METADATA: Metadata = {
  // absolute, not a plain string: the root layout's title template
  // ("%s | RampRate") would otherwise append a second " | RampRate" onto
  // this, since HOME_TITLE already ends in "RampRate" - confirmed via a
  // real build (a plain-string title on /terms does get the template
  // applied), not just from reading the docs.
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    "technology advisory",
    "enterprise IT sourcing",
    "data center procurement",
    "supplier negotiation",
    "Certified B Corp advisory",
    "RampRate",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://ramprate.com",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og.png"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageSeo("/");
  return withSeoOverrides(FALLBACK_METADATA, data?.seo);
}

export default function HomePage() {
  return <HomeContent />;
}
