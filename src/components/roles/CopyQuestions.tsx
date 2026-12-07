"use client";

import { useState } from "react";

export default function CopyQuestions({ questions }: { questions: string[] }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        questions.map((q, i) => `${i + 1}. ${q}`).join("\n"),
      );
      setMessage("Questions copied. Paste them into your note to us.");
    } catch {
      setMessage(
        "Copy was blocked here, so please select the questions above and copy them.",
      );
    }
  }

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center rounded-full border-2 border-white px-5 text-base font-semibold text-white transition-colors hover:bg-white/10"
      >
        Copy the questions
      </button>
      <p aria-live="polite" className="mt-3 text-sm text-white">
        {message}
      </p>
    </div>
  );
}
