/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/account", destination: "/", permanent: true },
      { source: "/pricing", destination: "/faq", permanent: true },
      { source: "/api/auth/signin", destination: "/", permanent: true },
    ];
  },
  experimental: {
    outputFileTracingIncludes: {
      "/api/og/[username]": ["./assets/**"],
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

module.exports = nextConfig;
