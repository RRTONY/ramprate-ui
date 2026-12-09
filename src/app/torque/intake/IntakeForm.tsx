"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";

const fields = [
  { label: "Nearest deadline or hearing", type: "date" },
  { label: "What is the deadline for?", type: "text" },
  { label: "Your name", type: "text", required: true },
  { label: "Your email", type: "email", required: true },
  { label: "Phone", type: "tel" },
  { label: "City and state", type: "text" },
  { label: "Who is on the other side?", type: "text" },
  {
    label: "What happened? Include key facts and dates.",
    type: "textarea",
    required: true,
  },
  {
    label: "What outcome are you looking for?",
    type: "textarea",
    required: true,
  },
  { label: "Where does the matter stand?", type: "text" },
  { label: "What types of evidence do you have?", type: "text" },
  { label: "Approximate amount or property involved", type: "text" },
  { label: "Who else is affected?", type: "text" },
];

const inputClass =
  "mt-1 block w-full rounded-lg border border-black/25 bg-white p-3 text-ink";

const subscribe = () => () => {};

export default function IntakeForm() {
  const [summary, setSummary] = useState("");
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  function buildSummary(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    for (const { label, required } of fields) {
      if (required && !String(data.get(label) ?? "").trim()) {
        const field = event.currentTarget.elements.namedItem(label);
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement
        ) {
          field.setCustomValidity(
            "Enter an answer before building your summary.",
          );
          field.reportValidity();
          return;
        }
      }
    }
    const lines = fields.flatMap(({ label }) => {
      const value = String(data.get(label) ?? "").trim();
      return value ? [label + ": " + value] : [];
    });
    setSummary(lines.join("\n\n"));
  }

  return (
    <form
      method="post"
      onSubmit={buildSummary}
      onChange={(event) => {
        const field = event.target;
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement
        ) {
          field.setCustomValidity("");
        }
        setSummary("");
      }}
      onReset={(event) => {
        for (const field of Array.from(event.currentTarget.elements)) {
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement
          ) {
            field.setCustomValidity("");
          }
        }
        setSummary("");
      }}
      className="space-y-5"
    >
      <p>
        If you’ve been served or have a deadline coming up, contact a licensed
        attorney or legal aid promptly. This form does not alert anyone.
      </p>
      <p>
        Short answers welcome. Fields marked * need an answer. Your browser puts
        the summary together. Share it only through a channel your RampRate
        contact has confirmed.
      </p>
      <fieldset disabled={!ready} className="space-y-5">
        {fields.map(({ label, type, required }) => (
          <label key={label} className="block">
            {label}
            {required ? " *" : ""}
            {type === "textarea" ? (
              <textarea
                className={inputClass}
                name={label}
                required={required}
                rows={4}
                maxLength={2000}
              />
            ) : (
              <input
                className={inputClass}
                name={label}
                type={type}
                required={required}
                maxLength={254}
              />
            )}
          </label>
        ))}
        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            className="rounded-lg bg-gold px-5 py-3 font-semibold text-ink"
          >
            Build my summary
          </button>
          <button
            type="reset"
            className="rounded-lg border border-black/25 px-5 py-3"
          >
            Start over
          </button>
        </div>
      </fieldset>
      <noscript>Enable JavaScript to build a summary in your browser.</noscript>
      <div aria-live="polite">
        {summary && (
          <label className="block">
            Summary ready to copy. Nothing was sent.
            <textarea
              className={inputClass}
              rows={10}
              readOnly
              value={summary}
            />
          </label>
        )}
      </div>
    </form>
  );
}
