/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || '.next',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    localeDetection: false,
  },
  async redirects() {
    return [
      { source: '/experiencia', destination: '/#experience', permanent: true },
      {
        source: '/es/experiencia',
        destination: '/es#experience',
        permanent: true,
        locale: false,
      },
    ];
  },
};

module.exports = nextConfig;
