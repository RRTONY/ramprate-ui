import type { Metadata } from "next";
import PaymentsIntakeForm from "@/components/payments/PaymentsIntakeForm";
import JsonLd, { breadcrumbJsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = {
  title: "Payments Advisory Client Intake",
  description:
    "7-section intake for merchants processing $1M+ annually. RampRate authors your payment processing RFP, shops it to 25+ vetted processors, and negotiates on your behalf.",
  alternates: { canonical: "/payments-advisory/intake" },
};

export default function PaymentsIntakePage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "https://ramprate.com" },
          {
            name: "Payments Advisory",
            url: "https://ramprate.com/payments-advisory",
          },
          {
            name: "Intake",
            url: "https://ramprate.com/payments-advisory/intake",
          },
        ])}
      />
      <section
        className="relative pt-32 pb-16 overflow-hidden"
        style={{ background: "var(--dark)" }}
      >
        <div className="glass-orb glass-orb-amber w-[400px] h-[400px] -top-40 -right-40" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
            style={{
              color: "var(--gold-light)",
              fontFamily: "var(--font-body)",
            }}
          >
            Client Intake
          </span>
          <h1
            className="text-balance text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tell us how you get paid&nbsp;today.
          </h1>
          <p
            className="text-pretty text-white/70 text-base leading-relaxed max-w-2xl"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Set aside about 15 minutes. Your answers help us write the RFP and
            match it to processors. Each section explains why we&nbsp;ask.
          </p>
        </div>
      </section>

      <section className="section-warm py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <PaymentsIntakeForm />
        </div>
      </section>
    </main>
  );
}
