/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@gptcommand/database", "@gptcommand/shared", "@gptcommand/ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "keyiuwecxaxexpfhhkqb.supabase.co"
      }
    ]
  },
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "prisma"]
  }
};

export default nextConfig;
