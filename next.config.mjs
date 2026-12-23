const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      // No other site may show this one inside a frame (clickjacking).
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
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
  // Inlined in client and server alike, so both sides always agree.
  env: { BOTID_ENABLED: process.env.VERCEL ? '1' : '' },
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
