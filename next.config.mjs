/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jbrdigital.com',
        pathname: '/team/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.1.25',
        port: '5070', // عدلتها هنا
        pathname: '/uploads/**',
      },
    ],
  },
}

export default nextConfig;
