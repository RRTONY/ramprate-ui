import Image from "next/image";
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
        <Image
          src="/images/torque-intake-door.webp"
          alt="A small steel wedge holds a heavy door open to a slit of warm light"
          width={1320}
          height={880}
          sizes="(max-width: 720px) calc(100vw - 2.5rem), 672px"
          className="mt-5 aspect-[2/1] w-full rounded-xl object-cover"
          priority
        />
        <h1 className="mt-4 font-display text-4xl">Where’s it stuck?</h1>
        <p className="my-4">
          Give us the short version. Who’s involved, what’s the clock doing, and
          what would count as a good ending?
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
