/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. CRITICAL: Disables double-mounting in dev mode. 
  // This fixes the infinite loop/crash with the Particles library.
  reactStrictMode: false,

  // 2. Helps avoid build errors during testing
  eslint: {
    ignoreDuringBuilds: true,
  },

  // 3. Keep your compiler setting (ensure it's compatible with your Next.js version)
  experimental: {
    reactCompiler: true,
    // This suppresses the "workspace root" warning if you are using Turbopack
    // turbopack: {
    //   resolveAlias: {
    //     // Custom aliases if needed
    //   },
    // },
  },
};

export default nextConfig;