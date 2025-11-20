/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    domains: ["plus.unsplash.com", "images.unsplash.com", "images.pexels.com"],
  },
};

export default nextConfig;
