import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://homepage-five-chi.vercel.app';

  const aiSearchBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'Claude-SearchBot',
    'PerplexityBot',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
      {
        userAgent: 'Yeti', // 네이버 검색 로봇
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
      ...aiSearchBots.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/admin', '/api/'],
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
