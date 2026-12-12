/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "themes.pixelstrap.com",
        pathname: "/zomo-app/**",
      },
    ],
  },
};

export default nextConfig;
