/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['3001-firebase-taking-stock-website-1755583807505.cluster-4xpux6pqdzhrktbhjf2cumyqtg.cloudworkstations.dev'],
}

export default nextConfig
