import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**", // This allows any path under the hostname
      },
    ],
  },
  output: "standalone",
  // Study pages are public but kept out of search results.
  async headers() {
    return [
      {
        source: "/msc/:file+",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  // The Z42 exercise links back to an older file name.
  async redirects() {
    return [
      {
        source: "/msc/kryptografia_mathima_sos_exetaseon_v2.html",
        destination:
          "/msc/kryptografia_mathima_sos_exetaseon_dialexeis_1-7.html",
        permanent: false,
      },
    ];
  },
  transpilePackages: ["motion"],
  webpack: (config, { dev }) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === "true") {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
