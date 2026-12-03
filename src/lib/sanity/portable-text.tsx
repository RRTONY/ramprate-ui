import React from "react";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "./image";

// ── Helpers ───────────────────────────────────────────────────────────────────

// Sanity asset refs encode intrinsic dimensions: `image-<id>-<w>x<h>-<ext>`.
// Reading them lets us give next/image real width/height (no layout shift)
// without expanding the asset in the GROQ query.
function dimsFromRef(ref: string): { width: number; height: number } {
  const match = ref?.match(/-(\d+)x(\d+)-/);
  if (match) return { width: Number(match[1]), height: Number(match[2]) };
  return { width: 800, height: 600 };
}

function getYouTubeId(url: string): string | null {
  const match = url?.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  );
  return match ? match[1] : null;
}

function getVimeoId(url: string): string | null {
  const match = url?.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : null;
}

// Joins the last two words of a paragraph or list item with a non-breaking space, so the
// last line never holds a single word at phone width (Tony's Plan B review, 2026-12-03).
// `text-pretty` does the same in new browsers; this also covers older iPhones. Lines under
// 4 words are left alone. If the text ends inside a mark (italic, bold, link), it looks one
// level into that mark.
const NBSP = " ";
const textOf = (node: React.ReactNode): string =>
  typeof node === "string"
    ? node
    : React.isValidElement<{ children?: React.ReactNode }>(node)
      ? React.Children.toArray(node.props.children).map(textOf).join("")
      : "";
function joinLastTwo(s: string): string | null {
  const trimmed = s.replace(/\s+$/, "");
  const i = trimmed.lastIndexOf(" ");
  if (i <= 0) return null;
  return (
    trimmed.slice(0, i) + NBSP + trimmed.slice(i + 1) + s.slice(trimmed.length)
  );
}
export function noWidow(children: React.ReactNode, depth = 0): React.ReactNode {
  const list = React.Children.toArray(children);
  if (depth === 0 && list.map(textOf).join("").trim().split(/\s+/).length < 4)
    return children;
  const last = list[list.length - 1];
  if (typeof last === "string") {
    const joined = joinLastTwo(last);
    if (joined === null) return children;
    list[list.length - 1] = joined;
    return list;
  }
  if (
    depth === 0 &&
    React.isValidElement<{ children?: React.ReactNode }>(last)
  ) {
    list[list.length - 1] = React.cloneElement(
      last,
      undefined,
      noWidow(last.props.children, 1),
    );
    return list;
  }
  return children;
}

const calloutStyles: Record<
  string,
  { bg: string; border: string; icon: string; label: string }
> = {
  tip: {
    bg: "rgba(130,180,80,0.08)",
    border: "oklch(0.6 0.15 140)",
    icon: "💡",
    label: "Tip",
  },
  info: {
    bg: "rgba(60,120,220,0.08)",
    border: "oklch(0.55 0.18 250)",
    icon: "ℹ️",
    label: "Info",
  },
  warning: {
    bg: "rgba(220,160,0,0.08)",
    border: "oklch(0.72 0.18 80)",
    icon: "⚠️",
    label: "Warning",
  },
  success: {
    bg: "rgba(40,180,100,0.08)",
    border: "oklch(0.6 0.18 160)",
    icon: "✅",
    label: "Success",
  },
  error: {
    bg: "rgba(220,60,60,0.08)",
    border: "oklch(0.55 0.22 20)",
    icon: "❌",
    label: "Error",
  },
};

// ── Components ────────────────────────────────────────────────────────────────

export const portableTextComponents: PortableTextComponents = {
  types: {
    // ── Divider ───────────────────────────────────────────────────────────────
    divider: ({ value }) => {
      const spacingMap: Record<string, string> = {
        sm: "16px",
        md: "32px",
        lg: "56px",
      };
      const margin = spacingMap[value?.spacing || "md"];
      return (
        <hr
          style={{
            border: "none",
            borderTop: `1px ${value?.style || "solid"} rgba(255,255,255,0.15)`,
            margin: `${margin} 0`,
          }}
        />
      );
    },

    // ── Spacer ────────────────────────────────────────────────────────────────
    spacer: ({ value }) => {
      const heightMap: Record<string, string> = {
        sm: "24px",
        md: "48px",
        lg: "80px",
        xl: "120px",
      };
      return (
        <div
          style={{ height: heightMap[value?.height || "md"] }}
          aria-hidden="true"
        />
      );
    },

    // ── Code Block ────────────────────────────────────────────────────────────
    codeBlock: ({ value }) => {
      if (!value?.code) return null;
      return (
        <figure style={{ margin: "28px 0" }}>
          {value.filename && (
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                borderRadius: "6px 6px 0 0",
                padding: "6px 16px",
                fontSize: "12px",
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.4)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {value.filename}
            </div>
          )}
          <pre
            style={{
              background: "rgba(0,0,0,0.35)",
              borderRadius: value.filename ? "0 0 6px 6px" : "6px",
              padding: "clamp(12px, 4vw, 20px)",
              overflowX: "auto",
              margin: 0,
              border: "1px solid rgba(255,255,255,0.06)",
              borderTop: value.filename ? "none" : undefined,
            }}
          >
            <code
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: "1.7",
                color: "rgba(255,255,255,0.85)",
                whiteSpace: "pre",
              }}
            >
              {value.code}
            </code>
          </pre>
          {value.language && value.language !== "text" && (
            <div
              style={{
                fontSize: "12px",
                color: "rgba(255,255,255,0.3)",
                marginTop: "6px",
                fontFamily: "var(--font-mono)",
              }}
            >
              {value.language}
            </div>
          )}
        </figure>
      );
    },

    // ── Callout / Notice Box ──────────────────────────────────────────────────
    callout: ({ value }) => {
      if (!value?.body) return null;
      const s = calloutStyles[value.type || "info"] || calloutStyles.info;
      return (
        <div
          style={{
            background: s.bg,
            borderLeft: `3px solid ${s.border}`,
            borderRadius: "0 6px 6px 0",
            padding: "14px 18px",
            margin: "24px 0",
          }}
        >
          {value.title ? (
            <div
              style={{
                fontWeight: 600,
                marginBottom: "6px",
                color: "rgba(255,255,255,0.9)",
                fontFamily: "var(--font-body)",
              }}
            >
              {s.icon} {value.title}
            </div>
          ) : (
            <span style={{ marginRight: "8px" }}>{s.icon}</span>
          )}
          <p
            style={{
              margin: 0,
              color: "rgba(255,255,255,0.75)",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              lineHeight: "1.6",
            }}
          >
            {!value.title && ""}
            {value.body}
          </p>
        </div>
      );
    },

    // ── Button / CTA ──────────────────────────────────────────────────────────
    button: ({ value }) => {
      if (!value?.label || !value?.url) return null;
      const alignMap: Record<string, string> = {
        left: "flex-start",
        center: "center",
        right: "flex-end",
      };
      const justify = alignMap[value.align || "left"];

      const baseStyle: React.CSSProperties = {
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "12px 24px",
        borderRadius: "6px",
        fontSize: "14px",
        fontWeight: 600,
        fontFamily: "var(--font-body)",
        textDecoration: "none",
        transition: "opacity 0.15s",
      };
      const styleMap: Record<string, React.CSSProperties> = {
        primary: { background: "oklch(0.55 0.15 30)", color: "#fff" },
        secondary: {
          background: "transparent",
          border: "2px solid oklch(0.55 0.15 30)",
          color: "oklch(0.82 0.15 75)",
        },
        ghost: {
          background: "transparent",
          color: "oklch(0.82 0.15 75)",
          padding: "12px 0",
        },
      };

      return (
        <div
          style={{ display: "flex", justifyContent: justify, margin: "24px 0" }}
        >
          <a
            href={value.url}
            target={value.newTab ? "_blank" : undefined}
            rel={value.newTab ? "noopener noreferrer" : undefined}
            style={{ ...baseStyle, ...styleMap[value.style || "primary"] }}
          >
            {value.label}
            {value.style === "ghost" && <span>→</span>}
          </a>
        </div>
      );
    },

    // ── YouTube ───────────────────────────────────────────────────────────────
    youtube: ({ value }) => {
      const id = getYouTubeId(value?.url || "");
      if (!id) return null;
      return (
        <figure style={{ margin: "28px 0" }}>
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              borderRadius: "6px",
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${id}`}
              title={value.caption || "YouTube video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
          {value.caption && (
            <figcaption
              className="mt-2 text-sm text-center"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },

    // ── Vimeo ─────────────────────────────────────────────────────────────────
    vimeo: ({ value }) => {
      const id = getVimeoId(value?.url || "");
      if (!id) return null;
      return (
        <figure style={{ margin: "28px 0" }}>
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              borderRadius: "6px",
            }}
          >
            <iframe
              src={`https://player.vimeo.com/video/${id}`}
              title={value.caption || "Vimeo video"}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
          {value.caption && (
            <figcaption
              className="mt-2 text-sm text-center"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },

    // ── Table (first row = header, first column = row labels) ─────────────────
    table: ({ value }) => {
      const rows: { _key: string; cells?: string[] }[] = value?.rows ?? [];
      if (rows.length < 2) return null;
      const [head, ...bodyRows] = rows;
      const wide = (head.cells?.length ?? 0) > 3;
      return (
        <figure className="my-8 -mx-5 sm:mx-0">
          <div
            className="overflow-x-auto px-5 sm:px-0"
            tabIndex={0}
            role="region"
            aria-label={value.caption || "Table"}
          >
            <table
              className={`w-full border-collapse text-left font-body text-sm ${wide ? "min-w-180" : ""}`}
            >
              {value.caption && (
                <caption className="mb-3 text-left text-sm text-white/45">
                  {value.caption}
                </caption>
              )}
              <thead>
                <tr className="border-b border-white/20">
                  {head.cells?.map((cell, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-3 py-3 align-bottom font-semibold text-white first:pl-0"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row) => (
                  <tr key={row._key} className="border-b border-white/8">
                    {row.cells?.map((cell, i) =>
                      i === 0 ? (
                        <th
                          key={i}
                          scope="row"
                          className="px-3 py-3 pl-0 align-top font-semibold text-white"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td
                          key={i}
                          className="px-3 py-3 align-top leading-relaxed text-white/80"
                        >
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      );
    },

    // ── FAQ accordion (native <details>, no client JS) ────────────────────────
    faq: ({ value }) => {
      const items: { _key: string; question?: string; answer?: string }[] = (
        value?.items ?? []
      ).filter(
        (item: { question?: string; answer?: string }) =>
          item?.question && item?.answer,
      );
      if (!items.length) return null;
      return (
        <div className="my-8 space-y-3">
          {items.map((item) => (
            <details
              key={item._key}
              className="group rounded-2xl border border-white/10 bg-dark-mid overflow-hidden"
            >
              <summary className="relative cursor-pointer list-none font-body font-bold text-[17px] leading-snug text-white px-5 py-4 pr-12 [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-3.5 text-xl text-gold group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-3.5 text-xl text-gold hidden group-open:inline"
                >
                  –
                </span>
              </summary>
              <p className="px-5 pb-5 font-body text-[15px] leading-relaxed text-white/70">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      );
    },

    // ── Image ─────────────────────────────────────────────────────────────────
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const align = value.alignment || value.className || "";
      const isLeft = align.includes("alignleft");
      const isRight = align.includes("alignright");
      const isCenter = align.includes("aligncenter");

      const imgStyle: React.CSSProperties = {
        border: "none",
        borderRadius: 0,
        boxShadow: "none",
        height: "auto",
        maxWidth: "100%",
        ...(value.width && { width: value.width }),
        ...(isLeft && { float: "left", margin: "20px 20px 20px 0" }),
        ...(isRight && { float: "right", margin: "20px 0 20px 20px" }),
        ...(isCenter && { display: "block", margin: "20px auto" }),
        ...(!isLeft &&
          !isRight &&
          !isCenter && { display: "block", margin: "20px 0" }),
      };

      const { width: refW, height: refH } = dimsFromRef(value.asset._ref);

      return (
        <figure style={{ margin: 0 }}>
          <Image
            src={urlFor(value).width(800).url()}
            alt={value.alt || ""}
            width={refW}
            height={refH}
            sizes="(max-width: 768px) 100vw, 800px"
            style={imgStyle}
            unoptimized
          />
          {value.caption && (
            <figcaption
              className={`mt-2 mb-6 text-sm text-white/45 ${isLeft || isRight ? "clear-both" : ""}`}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },

  block: {
    h1: ({ children }) => (
      <h1
        className="text-3xl font-bold mt-10 mb-4 text-white"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        className="text-2xl font-bold mt-10 mb-4 text-white"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        className="text-xl font-bold mt-8 mb-3 text-white"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        className="text-lg font-semibold mt-6 mb-2 text-white"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="mb-5 leading-relaxed text-pretty text-white/80 font-body">
        {noWidow(children)}
      </p>
    ),
    lead: ({ children }) => (
      <p className="mb-6 leading-relaxed text-pretty text-xl font-normal text-white/90 font-body">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className="border-l-4 pl-5 my-6 italic"
        style={{
          borderColor: "oklch(0.82 0.15 75)",
          color: "rgba(255,255,255,0.65)",
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </blockquote>
    ),
    pullquote: ({ children }) => (
      <blockquote
        style={{
          borderTop: "2px solid oklch(0.82 0.15 75)",
          borderBottom: "2px solid oklch(0.82 0.15 75)",
          margin: "36px 0",
          padding: "24px 0",
          textAlign: "center",
          fontFamily: "var(--font-display)",
          fontSize: "1.35rem",
          fontStyle: "italic",
          lineHeight: "1.5",
          color: "rgba(255,255,255,0.9)",
        }}
      >
        {children}
      </blockquote>
    ),
    textCenter: ({ children }) => (
      <p
        className="mb-5 leading-relaxed text-center"
        style={{
          color: "rgba(255,255,255,0.8)",
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </p>
    ),
    textRight: ({ children }) => (
      <p
        className="mb-5 leading-relaxed text-right"
        style={{
          color: "rgba(255,255,255,0.8)",
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </p>
    ),
    textJustify: ({ children }) => (
      <p
        className="mb-5 leading-relaxed"
        style={{
          color: "rgba(255,255,255,0.8)",
          fontFamily: "var(--font-body)",
          textAlign: "justify",
        }}
      >
        {children}
      </p>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul
        className="list-disc list-outside ml-6 mb-5 space-y-1.5"
        style={{
          color: "rgba(255,255,255,0.8)",
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol
        className="list-decimal list-outside ml-6 mb-5 space-y-1.5"
        style={{
          color: "rgba(255,255,255,0.8)",
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </ol>
    ),
  },

  listItem: {
    bullet: ({ children }) => (
      <li className="leading-relaxed text-pretty">{noWidow(children)}</li>
    ),
    number: ({ children }) => (
      <li className="leading-relaxed text-pretty">{noWidow(children)}</li>
    ),
  },

  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-white">{children}</strong>
    ),
    em: ({ children }) => (
      <em style={{ color: "rgba(255,255,255,0.9)" }}>{children}</em>
    ),
    underline: ({ children }) => (
      <span style={{ textDecoration: "underline" }}>{children}</span>
    ),
    "strike-through": ({ children }) => (
      <span style={{ textDecoration: "line-through", opacity: 0.7 }}>
        {children}
      </span>
    ),
    sup: ({ children }) => (
      <sup style={{ fontSize: "0.75em", verticalAlign: "super" }}>
        {children}
      </sup>
    ),
    sub: ({ children }) => (
      <sub style={{ fontSize: "0.75em", verticalAlign: "sub" }}>{children}</sub>
    ),
    highlight: ({ children }) => (
      <mark
        style={{
          background: "oklch(0.82 0.18 80)",
          color: "oklch(0.15 0.02 50)",
          borderRadius: "2px",
          padding: "0 2px",
        }}
      >
        {children}
      </mark>
    ),
    code: ({ children }) => (
      <code
        className="px-1.5 py-0.5 rounded text-sm font-mono"
        style={{
          background: "rgba(255,255,255,0.08)",
          color: "oklch(0.82 0.15 75)",
        }}
      >
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const target = value?.blank ? "_blank" : undefined;
      return (
        <a
          href={value?.href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className="underline underline-offset-2 transition-opacity hover:opacity-70"
          style={{ color: "oklch(0.82 0.15 75)" }}
        >
          {children}
        </a>
      );
    },
    internalLink: ({ children, value }) => {
      const href = value?.reference?.slug?.current
        ? `/${value.reference.slug.current}`
        : "#";
      return (
        <Link
          href={href}
          className="underline underline-offset-2 hover:opacity-70"
          style={{ color: "oklch(0.82 0.15 75)" }}
        >
          {children}
        </Link>
      );
    },
  },
};

export { PortableText };
