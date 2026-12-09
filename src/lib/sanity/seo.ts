import type { Metadata } from "next";
import { sanityFetch } from "./client";
import { pageSeoQuery } from "./queries";
import { urlFor } from "./image";

export type SeoFields = {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ogImage?: any;
};

// The site-wide share picture (public/og.png), used whenever a page or post
// has no picture of its own, so a shared link never shows up without one.
export const DEFAULT_SHARE_IMAGE = "/og.png";

// Share-image list for openGraph/twitter `images`: the first Sanity image
// given (e.g. seo.ogImage, then mainImage) at 1200x630, else the site default.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function shareImages(...candidates: any[]): string[] {
  const image = candidates.find(Boolean);
  return [image ? urlFor(image).width(1200).height(630).url() : DEFAULT_SHARE_IMAGE];
}

export async function getPageSeo(route: string) {
  return sanityFetch<{ seo?: SeoFields } | null>({
    query: pageSeoQuery,
    params: { route },
    tags: ["pageSeo"],
    revalidate: 60,
  });
}

// The root layout's title template ("%s | RampRate") appends the site name to
// every page title automatically. Editors sometimes also type "| RampRate"
// directly into a Sanity metaTitle field out of habit, which then gets the
// suffix appended a second time (e.g. "Post Title | RampRate | RampRate").
// Strip a trailing site-name suffix from Sanity-authored titles so the
// template only ever adds it once.
const SITE_NAME = "RampRate";
const SITE_NAME_SUFFIX_RE = new RegExp(
  `\\s*[|\\-–—]\\s*${SITE_NAME}\\s*$`,
  "i",
);

export function stripSiteNameSuffix(title?: string): string | undefined {
  if (!title) return title;
  const stripped = title.replace(SITE_NAME_SUFFIX_RE, "").trim();
  return stripped || title;
}

// A leading "RampRate | " lead-in (as opposed to a trailing suffix) - some
// Sanity-authored titles were written this way (e.g. the homepage's
// "RampRate | Technology. Capital. Intelligence. Human Impact."). stripSiteNameSuffix above only catches
// a *trailing* mention, so this catches the other shape.
const SITE_NAME_PREFIX_RE = new RegExp(
  `^\\s*${SITE_NAME}\\s*[|\\-–—]\\s*`,
  "i",
);

// Normalizes a Sanity-authored title to exactly one "RampRate" mention, as
// a trailing " | RampRate" suffix, regardless of whether the editor typed
// it with a leading "RampRate |", a trailing "| RampRate", both, or neither.
// The caller wraps the result in `{ absolute }` (see below) rather than
// passing it through as a plain string - a plain string here would still
// get the root layout's own title template ("%s | RampRate") applied on
// top, doubling the brand name a second time regardless of how carefully
// this function normalizes things. Confirmed via a real build that this
// exact double-suffix bug was live on the homepage before this fix.
export function normalizeSanityTitle(title: string): string {
  const withoutTrailing = stripSiteNameSuffix(title) ?? title;
  const withoutLeading = withoutTrailing
    .replace(SITE_NAME_PREFIX_RE, "")
    .trim();
  const core = withoutLeading || withoutTrailing;
  return `${core} | ${SITE_NAME}`;
}

// Overlays Sanity-authored SEO fields onto a page's hardcoded fallback
// metadata. Only fields an editor actually filled in are overridden -
// everything else (icons, robots, etc.) keeps flowing from the fallback.
export function withSeoOverrides(
  fallback: Metadata,
  seo?: SeoFields | null,
): Metadata {
  if (!seo) return fallback;

  const title = seo.metaTitle
    ? { absolute: normalizeSanityTitle(seo.metaTitle) }
    : fallback.title;
  const description = seo.metaDescription || fallback.description;
  const keywords = seo.keywords?.length ? seo.keywords : fallback.keywords;
  const ogImages = seo.ogImage ? shareImages(seo.ogImage) : undefined;

  return {
    ...fallback,
    title,
    description,
    keywords,
    openGraph: {
      ...fallback.openGraph,
      title: stripSiteNameSuffix(seo.metaTitle) || fallback.openGraph?.title,
      description: seo.metaDescription || fallback.openGraph?.description,
      images: ogImages || fallback.openGraph?.images,
    },
  };
}
