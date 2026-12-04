import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixes Lighthouse's "Missing source maps for large first-party JavaScript"
  // Best Practices check. Trade-off is more readable client source in devtools
  // for anyone who looks - acceptable for a public marketing site with no
  // server secrets in client code, in exchange for real stack traces in any
  // error-tracking tool.
  productionBrowserSourceMaps: true,
  // The MCP server's check_code_quality tool runs ESLint programmatically
  // (src/lib/admin/code-check.ts). ESLint's flat-config system resolves some
  // of its own internals (e.g. eslint/lib/config-api.js) via a dynamic
  // require Next's build-time output-file tracing doesn't follow statically,
  // so without this the deployed function 500s with "Cannot find module
  // .../eslint/lib/config-api.js" the moment it's invoked - confirmed live
  // in production, not just suspected. Pulling in the whole eslint* /
  // @eslint / @typescript-eslint tree (not just the one missing file) since
  // there could be other dynamically-required internals beyond this one and
  // each guess costs a full deploy cycle to verify.
  // code-check.ts imports eslint.config.mjs so file tracing can follow the
  // config's plugins (and their helpers, like fast-glob) into the function.
  // Bundling them fails (eslint-plugin-import requires an ESLint internal
  // that only exists at runtime), so they stay plain node_modules packages:
  // loaded at runtime, but still traced and copied into the function.
  serverExternalPackages: ["eslint", "eslint-config-next"],
  outputFileTracingIncludes: {
    // The Cato briefs' images are read at request time (only for a signed-in
    // reader), so tracing can't see them on its own.
    "/cato-brief-strategic/media/\\[file\\]": ["./src/lib/cato-brief/media/*"],
    "/cato-digital-financing/media/\\[file\\]": [
      "./src/lib/cato-brief/media/*",
    ],
    "/api/mcp": [
      "./node_modules/eslint*/**/*",
      "./node_modules/@eslint/**/*",
      "./node_modules/@typescript-eslint/**/*",
      "./node_modules/@next/eslint-plugin-next/**/*",
    ],
    "/api/mcp/\\[token\\]": [
      "./node_modules/eslint*/**/*",
      "./node_modules/@eslint/**/*",
      "./node_modules/@typescript-eslint/**/*",
      "./node_modules/@next/eslint-plugin-next/**/*",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  // Netlify's netlify.toml [[headers]] block only applies to files served
  // directly from the publish directory - Next-rendered routes go through
  // @netlify/plugin-nextjs functions/edge and never see those headers, so
  // they have to be set here instead. CSP is deliberately still not set -
  // this app loads inline analytics-init scripts that need nonces/hashes
  // done carefully, not bundled into a headers cleanup.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Old WordPress-era addresses still linked from posts (site-wide link
      // check, 2026-12-05). Each goes to the same post's current address.
      ...[
        [
          "/ramprate-is-b-certified-corp-the-accolade-is-a-clear-sign-our-business-is-on-the-right-track",
          "/blog/b-corp-certified",
        ],
        ["/flow/origin", "/flow/origin-story"],
        [
          "/if-cloud-is-mainstream-2",
          "/blog/if-cloud-is-mainstream-2-existing-cloud",
        ],
        [
          "/from-supply-chain-to-blockchain-heal-the-body-mind-and-earth",
          "/blog/supply-chain-blockchain-heal",
        ],
        ["/tonys", "/blog/supply-chain-blockchain-heal"],
        [
          "/the-ball-and-blockchain-obstacles-to-a-world-changing-trajectory",
          "/thinking/ball-and-blockchain",
        ],
        ["/ramprate", "/"],
      ].map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      {
        source: "/bio",
        destination: "/biochain",
        permanent: true,
      },
      {
        source: "/champion",
        destination: "/champions",
        permanent: true,
      },
      {
        // The Cato briefs used to be standalone encrypted files in public/.
        // They now live at proper Next.js pages; links already shared with
        // lenders keep working.
        source: "/cato-digital-financing-strategic.html",
        destination: "/cato-brief-strategic",
        permanent: true,
      },
      {
        source: "/cato-digital-financing.html",
        destination: "/cato-digital-financing",
        permanent: true,
      },
      {
        source: "/nda",
        destination: "https://ramprate.s.gy/nda-sign",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
