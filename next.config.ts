import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The boutique renamed itself from Swoon Lafayette to Flutter Boutique Lafayette.
      {
        source: "/business/swoon-boutique-lafayette",
        destination: "/business/flutter-boutique-lafayette",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
