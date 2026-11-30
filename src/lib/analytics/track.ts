"use client";

// Thin wrapper around the GA4 (gtag) script loaded in src/app/layout.tsx -
// fires a custom event if it's present, and silently no-ops otherwise
// (analytics blockers, GA disabled, etc. should never break the calling UI).
export function trackEvent(name: string, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;

  try {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") {
      gtag("event", name, props ?? {});
    }
  } catch {
    // never let analytics break the UI
  }
}
