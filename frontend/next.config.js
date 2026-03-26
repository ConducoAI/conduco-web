/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/api/**',
      },
    ],
  },
  async rewrites() {
    return [
      // Rewrite backend API routes (excluding NextAuth)
      {
        source: '/api/v1/:path*',
        destination: 'http://localhost:8000/api/v1/:path*',
      },
      {
        source: '/api/auth/login',
        destination: 'http://localhost:8000/auth/login',
      },
      {
        source: '/api/auth/register',
        destination: 'http://localhost:8000/auth/register',
      },
      // Note: NextAuth routes (/api/auth/providers, /api/auth/session, etc.) 
      // will be handled locally by NextAuth
    ];
  },
};

module.exports = nextConfig;
