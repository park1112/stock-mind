import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stockmind.ai'
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/market',
          '/ai-analysis',
          '/charts',
          '/login',
          '/register',
        ],
        disallow: [
          '/api/',
          '/settings/',
          '/portfolio/',
          '/watchlist/',
          '/alerts/',
          '/admin/',
          '/_next/',
          '/private/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/market',
          '/ai-analysis',
          '/charts',
          '/login',
          '/register',
        ],
        disallow: [
          '/api/',
          '/settings/',
          '/portfolio/',
          '/watchlist/',
          '/alerts/',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}