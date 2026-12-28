const withNextIntl = require("next-intl/plugin")("./src/i18n.ts");

// Content-Security-Policy is set in src/proxy.ts, it needs a fresh nonce per request
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // next/image is unused; closes /_next/image
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
};

module.exports = withNextIntl(nextConfig);
