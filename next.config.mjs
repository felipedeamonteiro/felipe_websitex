const securityHeaders = [
  // No other site may show this one inside a frame (clickjacking).
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  // Production only: `next dev` serves one of its scripts with a wrong MIME type.
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'X-Content-Type-Options', value: 'nosniff' }]
    : []),
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['three'],
  i18n: {
    locales: ['pt-BR', 'en', 'es', 'ja'],
    defaultLocale: 'pt-BR',
    localeDetection: false,
  },
  async headers() {
    return [{ source: '/:path*', locale: false, headers: securityHeaders }];
  },
};

export default nextConfig;
