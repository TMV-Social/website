const STUDIO_REWRITE = {
  source: '/studio/:path*',
  destination:
    process.env.NODE_ENV === 'development'
      ? 'http://localhost:3333/studio/:path*'
      : '/studio/index.html',
};

module.exports = {
  rewrites: () => [STUDIO_REWRITE],
  images: {
    domains: ['cdn.sanity.io', 'tailwindui.com', 'images.unsplash.com'],
  },
  experimental: {images: {layoutRaw: true}},
};
