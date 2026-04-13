/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        // 'port' and 'pathname' can be omitted or set to '**' for all paths
      },
    ],
  },
};

export default nextConfig;