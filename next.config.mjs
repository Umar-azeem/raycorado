/** @type {import('next').NextConfig} */

// Once NEXT_PUBLIC_SITE_URL points at the real domain, tell search engines
// not to index the *.vercel.app copy so the site isn't indexed twice.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
const finalDomainLive = siteUrl !== "" && !siteUrl.includes("vercel.app");

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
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
      // Old or mistyped program URLs → the real pages
      { source: "/loan-programs/fixed-rate-frm-loans", destination: "/loan-programs/conventional-loans", permanent: true },
      { source: "/loan-programs/adjustable-rate-arm-loans", destination: "/loan-programs/conventional-loans", permanent: true },
      // Leftover template pages
      { source: "/services", destination: "/loan-programs", permanent: true },
      { source: "/services/:slug", destination: "/loan-programs", permanent: true },
    ];
  },
};

export default nextConfig;
