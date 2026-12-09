import type { Metadata } from "next";
import Link from "next/link";
import IntakeForm from "./IntakeForm";

export const metadata: Metadata = {
  title: "Torque Intake",
  description: "Prepare a short summary for RampRate’s Torque team.",
  robots: { index: false, follow: false },
};

export default function TorqueIntakePage() {
  return (
    <main className="section-warm px-5 pb-20 pt-32">
      <div className="mx-auto max-w-2xl">
        <Link href="/torque" className="underline">
          RampRate / Torque
        </Link>
        <h1 className="mt-4 font-display text-4xl">Tell us what’s going on</h1>
        <p className="my-4">
          Start with the people involved, the deadline, and what a good outcome
          looks like.
        </p>
        <p className="mb-8">
          Torque is a RampRate advisory practice. It is not a law firm and does
          not provide legal advice. Leave out confidential legal advice,
          sensitive documents, and account details.
        </p>
        <IntakeForm />
      </div>
    </main>
  );
}
