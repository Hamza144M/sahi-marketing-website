/** @type {import('next').NextConfig} */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // `npm run export` produces a fully static site in /out (any static host).
  // `npm run build` keeps full Next.js features (image optimisation etc.) for Vercel/Node hosting.
  ...(isExport ? { output: "export", trailingSlash: true } : {}),
  images: {
    unoptimized: isExport,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
