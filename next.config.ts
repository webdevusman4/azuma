import type { NextConfig } from "next";

// Content Security Policy. Everything the site loads comes from its own domain (images, self-hosted fonts, the
// contact form's POST), so other origins are refused. Next.js's inline bootstrap scripts need 'unsafe-inline'
// unless every page is rendered per request with a nonce, which would end static pages; React and the dev server
// also need 'unsafe-eval' in development. (Vercel's comment toolbar on preview links is blocked; the site is not.)
const isDev = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Standalone output runs on Hostinger's Node.js hosting through server.js (same setup as HiScale).
  // Netlify's Next.js adapter manages its own output, so standalone is switched off there (Netlify sets NETLIFY=true).
  output: process.env.NETLIFY ? undefined : "standalone",
  poweredByHeader: false,
  // Old WordPress URLs (Project Bible: SEO plan). Trailing slashes are stripped by Next.js automatically.
  async redirects() {
    return [
      { source: "/publications", destination: "/insights", permanent: true },
      {
        source: "/top-5-tax-planning-strategies-for-small-businesses-in-2025-by-arsalan-zahid-ceo-azuma-financial-and-tax-solutions",
        destination: "/insights/tax-planning-strategies-small-businesses-2025",
        permanent: true,
      },
      { source: "/pricing", destination: "/contact", permanent: false },
      { source: "/services/tax-planning-preparation", destination: "/services#tax", permanent: true },
      { source: "/services/bookkeeping-financial-statements", destination: "/services#accounting", permanent: true },
      { source: "/services/financial-planning-forecasting", destination: "/services#cfo", permanent: true },
      { source: "/services/corporate-structuring-compliance", destination: "/services#corporate", permanent: true },
      { source: "/services/audit-support", destination: "/services#audit", permanent: true },
      { source: "/services/business-advisory", destination: "/services#advisory", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      { source: "/metform-form/:path*", destination: "/contact", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
