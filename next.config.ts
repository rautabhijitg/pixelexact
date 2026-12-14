import type { NextConfig } from "next";

// Content-Security-Policy, shipped in Report-Only mode first: browsers log any
// violation to the console without blocking anything. Once a production
// deploy shows no violations, rename the header to "Content-Security-Policy"
// to enforce it. 'unsafe-inline' is required for Next.js's inline bootstrap
// scripts and the inline GA snippet (no nonce pipeline in this app).
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Don't advertise the framework in an X-Powered-By response header.
  poweredByHeader: false,
  async redirects() {
    return [
      // One canonical hostname: send the bare domain to www (permanent).
      {
        source: "/:path*",
        has: [{ type: "host", value: "pixelexact.com" }],
        destination: "https://www.pixelexact.com/:path*",
        permanent: true,
      },
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/work/saas-dashboard-redesign", destination: "/work/healthcare-self-service-portal-redesign", permanent: true },
      { source: "/services/frontend-development", destination: "/services/frontend-application-development", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Apply these security headers to every page and route
        source: '/:path*',
        headers: [
          {
            // 1. Prevents browser-side HTTPS downgrades (HSTS). Deliberately
            // scoped to this domain only - no includeSubDomains, since
            // subdomains aren't guaranteed to be served over HTTPS. (Note:
            // includeSubDomains is also a hard requirement for HSTS preload
            // submission, so preload is dropped too - it isn't valid without it.)
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000',
          },
          {
            // 2. Prevents clickjacking by blocking other sites from framing your content
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            // 3. Prevents browsers from guessing/sniffing the MIME type of a file
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            // 4. Limits how much referrer URL data is sent to other origins
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            // 5. This site doesn't use any of these browser APIs, so deny them outright
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          // 6. Production only: the dev server's hot reloading relies on eval,
          // which this policy would (report-only) flag on every page.
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
