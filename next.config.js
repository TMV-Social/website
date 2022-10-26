const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['cdn.sanity.io', 'tailwindui.com', 'images.unsplash.com'],
  },
};

module.exports = nextConfig;
