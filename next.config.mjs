/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Photos déjà déclinées en 640 et 828 px, voir lib/image-loader.ts
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [640, 828, 1920],
    imageSizes: [],
  },
  experimental: {
    // 404 commune aux deux layouts racines (fr et en), voir app/global-not-found.tsx
    globalNotFound: true,
  },
}

export default nextConfig
