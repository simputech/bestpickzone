import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/preview/'],
      },
    ],
    sitemap: ['https://bestpickzone.com/sitemap.xml', 'https://bestpickzone.com/feed.xml'],
  };
}
