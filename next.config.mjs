/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // 404 commune aux deux layouts racines (fr et en), voir app/global-not-found.tsx
    globalNotFound: true,
  },
}

export default nextConfig
