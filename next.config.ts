import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    // paper.js (Open Studio's Vector app) pulls these in for Node; the
    // browser build maps them to nothing, so do the same for the server.
    resolveAlias: {
      jsdom: "./src/lib/stubs/empty-module.js",
      "jsdom/lib/jsdom/living/generated/utils": "./src/lib/stubs/empty-module.js",
      canvas: "./src/lib/stubs/empty-module.js",
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  outputFileTracingIncludes: {
    "/api/handbook/download": ["./handbook-assets/**/*"],
    "/api/handbook/email": ["./handbook-assets/**/*"],
    "/api/course/bonus": ["./handbook-assets/**/*"],
    "/api/kits/download": ["./handbook-assets/**/*"],
    "/api/gift-tags/download": ["./gift-tag-assets/**/*"],
    "/api/resume-builder": ["./src/lib/resume/fonts/*.ttf"],
  },
  rewrites: async () => ({
    // The Marbles switch on the home page sets this cookie. Without it (first
    // visits, search engines, shared links) "/" is always the normal page.
    beforeFiles: [
      { source: "/", has: [{ type: "cookie", key: "home", value: "marbles" }], destination: "/marbles" },
    ],
    // The game is a plain static page (public/survive-as-a-pm), no React.
    afterFiles: [
      { source: "/survive-as-a-pm", destination: "/survive-as-a-pm/index.html" },
    ],
    fallback: [],
  }),
  // The travel assistant article was replaced by a fuller version.
  redirects: async () =>
    ["/blogs", "/articles", "/productshot/articles"].map((base) => ({
      source: `${base}/ai-assistant-guest-chat-pm-lessons`,
      destination: "/blogs/makemytrip-myra-ai-assistant-pm-teardown",
      permanent: true,
    })),
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "X-Frame-Options",
          value: "SAMEORIGIN",
        },
        // The legacy XSS auditor is gone from modern browsers and could itself
        // be abused in old ones; "0" is the current OWASP recommendation.
        {
          key: "X-XSS-Protection",
          value: "0",
        },
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
        // Camera/mic are used by the inspector, issue-check and passport-photo
        // tools on this origin only; nothing embedded may ask for them.
        {
          key: "Permissions-Policy",
          value: "camera=(self), microphone=(self), geolocation=(self), browsing-topics=()",
        },
        // Deliberately minimal: blocks clickjacking, <base> hijacking and
        // plugin content without touching scripts (GTM, Razorpay, Supabase).
        {
          key: "Content-Security-Policy",
          value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
        },
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ],
    },
    // Signed-in apps, account flows and unlisted tools: keep them out of search.
    ...[
      "/journey/:path*",
      "/productshot/login",
      "/productshot/bookmarks",
      "/productshot/files/:path*",
      "/productshot/auth/:path*",
      "/course/dashboard",
      "/course/bonuses/:path*",
      "/course/bonuses",
      "/course/signup",
      "/unsubscribe",
      "/handbook/success",
      "/api/:path*",
    ].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    })),
  ],
};

export default nextConfig;
