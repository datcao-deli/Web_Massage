import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "danamaspa.vn" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/vi",
        permanent: true,
      },
      {
        source: "/vn",
        destination: "/vi",
        permanent: true,
      },
      {
        source: "/vn/:path*",
        destination: "/vi/:path*",
        permanent: true,
      },
      {
        source: "/:lang(vi|en|ko|zh|ja|ru)/tin-tuc/massage-vo-nguyen-giap-da-nang",
        destination: "/:lang/tin-tuc/massage-duong-2-thang-9-da-nang",
        permanent: true,
      },
      {
        source: "/tin-tuc/massage-vo-nguyen-giap-da-nang",
        destination: "/tin-tuc/massage-duong-2-thang-9-da-nang",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Canonical Korean prefix "/kr" -> internal "/ko"
        {
          source: "/kr",
          destination: "/ko",
        },
        {
          source: "/kr/:path*",
          destination: "/ko/:path*",
        },
        // Unprefixed English single-segment paths ("/dich-vu", "/bamboo-massage", etc.)
        {
          source:
            "/:slug((?!(?:api|_next|images|flags|vi|en|ko|kr|zh|ja|ru|vn|favicon\\.ico|robots\\.txt|sitemap\\.xml)(?:/|$))[^./]+)",
          destination: "/en/:slug",
        },
        // Unprefixed English nested paths ("/tin-tuc/benefits-of-full-body-massage")
        {
          source:
            "/:first((?!(?:api|_next|images|flags|vi|en|ko|kr|zh|ja|ru|vn)(?:/|$))[^./]+)/:rest*",
          destination: "/en/:first/:rest*",
        },
      ],
    };
  },
};

export default nextConfig;
