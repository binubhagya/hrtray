import type { NextConfig } from "next";

/** Allow next/image to load uploads served by Strapi (STRAPI_URL). */
const strapi = process.env.STRAPI_URL ? new URL(process.env.STRAPI_URL) : null;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // The hero screenshots are rendered at quality 90 to keep UI text crisp.
    qualities: [75, 90],
    remotePatterns: strapi
      ? [{ protocol: strapi.protocol.replace(":", "") as "http" | "https", hostname: strapi.hostname, port: strapi.port, pathname: "/uploads/**" }]
      : [],
    // Local Strapi runs on localhost, which the optimizer blocks by default.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
};

export default nextConfig;
