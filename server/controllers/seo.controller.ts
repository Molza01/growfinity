import type { Request, Response } from 'express';
import { STATIC_PATHS } from '@shared/seo';
import { env } from '../config/env';
import { BlogPost } from '../models/BlogPost';

export async function sitemap(_req: Request, res: Response) {
  const posts = await BlogPost.find({ isPublished: true }).select('slug updatedAt').lean();
  const urls = [
    ...STATIC_PATHS.map((p) => `<url><loc>${env.siteUrl}${p === '/' ? '' : p}</loc></url>`),
    ...posts.map(
      (p) => `<url><loc>${env.siteUrl}/blog/${p.slug}</loc><lastmod>${p.updatedAt.toISOString()}</lastmod></url>`,
    ),
  ];
  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`,
    );
}

export function robots(_req: Request, res: Response) {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${env.siteUrl}/sitemap.xml\n`);
}
