/** @type {import('next').NextConfig} */

// Once NEXT_PUBLIC_SITE_URL points at the real domain, tell search engines
// not to index the *.vercel.app copy so the site isn't indexed twice.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
const finalDomainLive = siteUrl !== "" && !siteUrl.includes("vercel.app");

// ---------- languages (see lib/i18n/config.ts) ----------
// English pages keep their original URLs; Spanish pages live under /es.
// Everything except these prefixes is an English page address.
const notPage = "es(?:/|$)|en(?:/|$)|api(?:/|$)|_next|_vercel";
// A visitor who chose Spanish and opens an English address gets the Spanish
// page. Only visitors who used the switcher have this cookie, so search engines
// and first-time visitors always get the address they asked for. Requests made
// while moving around inside the site ("rsc") are left alone.
const choseSpanish = {
  has: [{ type: "cookie", key: "site_lang", value: "es" }],
  missing: [{ type: "header", key: "rsc" }],
  permanent: false,
};

const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    if (!finalDomainLive) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // English has one address per page: /about, not /en/about
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      // Old or mistyped program URLs → the real pages
      { source: "/loan-programs/fixed-rate-frm-loans", destination: "/loan-programs/conventional-loans", permanent: true },
      { source: "/loan-programs/adjustable-rate-arm-loans", destination: "/loan-programs/conventional-loans", permanent: true },
      { source: "/es/loan-programs/fixed-rate-frm-loans", destination: "/es/loan-programs/conventional-loans", permanent: true },
      { source: "/es/loan-programs/adjustable-rate-arm-loans", destination: "/es/loan-programs/conventional-loans", permanent: true },
      // Leftover template pages
      { source: "/services", destination: "/loan-programs", permanent: true },
      { source: "/services/:slug", destination: "/loan-programs", permanent: true },
      // Returning visitors who chose Spanish
      { source: "/", destination: "/es", ...choseSpanish },
      { source: `/:path((?!${notPage}|.*\\.[^/]+$).*)`, destination: "/es/:path", ...choseSpanish },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: `/:path((?!${notPage}).*)`, destination: "/en/:path" },
    ];
  },
};

export default nextConfig;
