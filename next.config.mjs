/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true
  },
  webpack: (config, { isServer }) => {
    // Increase chunk loading timeout for large 3D assets
    config.output.chunkLoadTimeout = 300000; // 300 seconds (5 minutes)
    return config;
  }
};

export default nextConfig;
