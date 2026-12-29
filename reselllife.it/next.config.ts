import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "10.*.*.*",
    "192.168.*.*",
    "172.*.*.*",
    "*.local",
    "*.ngrok-free.app",
    "*.ngrok-free.dev",
    "*.ngrok.io",
    "*.trycloudflare.com",
  ],
  async redirects() {
    return [
      {
        source: "/fornitoriresellife",
        destination: "/fornitori",
        permanent: true,
      },
      {
        source: "/lancio",
        destination: "/",
        permanent: true,
      },
      {
        source: "/copia-di-fornitori",
        destination: "/fornitori#coaching",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
