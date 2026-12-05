/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Only the dev-only landing editor uses the TypeScript parser at runtime.
  serverExternalPackages: ["typescript"],
  // Lets client components hide controls that only matter with real accounts.
  env: {
    NEXT_PUBLIC_DEMO_MODE: process.env.DEMO_MODE === "true" ? "true" : "false",
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
