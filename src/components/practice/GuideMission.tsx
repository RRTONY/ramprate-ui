import Image from "next/image";
import { mission, vision } from "@/lib/practice-guide";

export default function GuideMission() {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:items-center">
      <Image
        src="/images/practice-guide/bridge.webp"
        alt="A silver service bell on a small bridge between two stacks of business reports."
        width={1120}
        height={747}
        sizes="(max-width: 768px) 100vw, 560px"
        className="w-full h-auto rounded-xl"
      />
      <dl className="space-y-8 text-left">
        {[
          ["Our mission", mission],
          ["Our vision", vision],
        ].map(([term, text]) => (
          <div key={term}>
            <dt className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[oklch(0.52_0.12_70)]">
              {term}
            </dt>
            <dd className="font-display mt-2 text-2xl sm:text-3xl font-medium text-ink text-balance">
              {text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
