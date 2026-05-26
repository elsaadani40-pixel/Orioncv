import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // تفعيل معايير التجميع للـ Webpack وحل تحذيرات top-level-await بنجاح كامل
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      topLevelAwait: true,
    };
    return config;
  }
};

export default nextConfig;
