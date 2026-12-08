import type { Metadata } from "next";
import JsonLd, {
  serviceJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/shared/JsonLd";
import { faqs } from "./faq-data";
import PracticeGuideSection from "@/components/practice/PracticeGuideSection";

export const metadata: Metadata = {
  title: "BioChain Sourcing - Verified Biologics Procurement",
  description:
    "RampRate's BioChain practice: verified sourcing for peptides, exosomes, stem cells, and regenerative biologics. 25 years of procurement intelligence applied to the healing economy.",
  keywords: [
    "peptide sourcing",
    "exosome sourcing",
    "stem cell procurement",
    "regenerative medicine supply chain",
    "biologics supplier sourcing",
    "NAD+ sourcing",
    "peptide marketplace",
    "peptide supplier network",
    "verified peptide suppliers",
    "B2B peptide sourcing",
    "research peptides",
    "BPC-157",
    "TB-500",
    "research-use-only (RUO) peptides",
    "compounded pharmacy peptides",
    "peptide synthesis",
    "Certificate of Analysis (COA) verified",
    "cGMP certified peptide manufacturer",
  ],
  alternates: { canonical: "/biochain" },
  openGraph: {
    title: "BioChain Sourcing | RampRate",
    description:
      "Verified sourcing intelligence for peptides, exosomes, stem cells, and regenerative biologics.",
    url: "https://ramprate.com/biochain",
    type: "website",
    images: ["/og.png"],
  },
};

export default function BioChainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "BioChain Sourcing",
          description:
            "Verified sourcing advisory for peptides, exosomes, stem cells, and regenerative biologics - supplier qualification, validated pricing, and contract negotiation.",
          url: "https://ramprate.com/biochain",
          serviceType: "Biologics sourcing advisory",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          {
            name: "BioChain Sourcing",
            url: "https://ramprate.com/biochain",
          },
        ])}
      />
      <JsonLd
        data={faqJsonLd(
          faqs.map((f) => ({ question: f.question, answer: f.answer })),
        )}
      />
      {children}
      <PracticeGuideSection slug="biochain" />
    </>
  );
}
