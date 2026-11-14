import express from 'express';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE_META, DEFAULT_OG_IMAGE } from '@shared/seo';
import { env } from './config/env';
import routes from './routes';
import { apiLimiter } from './middleware/rateLimit';
import { errorHandler, notFound } from './middleware/errorHandler';
import { robots, sitemap } from './controllers/seo.controller';
import { BlogPost } from './models/BlogPost';
import { escapeHtml } from './utils/slug';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, '../dist');

export function createApp() {
  const app = express();
  if (env.trustProxy) app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          ...helmet.contentSecurityPolicy.getDefaultDirectives(),
          'img-src': ["'self'", 'data:', 'https:'],
        },
      },
    }),
  );
  app.use(express.json({ limit: '20kb' }));

  app.get('/robots.txt', robots);
  app.get('/sitemap.xml', sitemap);
  app.use('/api', apiLimiter, routes);
  app.use('/api', notFound);

  // Production: serve the built React app and inject per-page metadata for crawlers and link previews.
  if (fs.existsSync(path.join(dist, 'index.html'))) {
    const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
    app.use(express.static(dist, { index: false, maxAge: '1h' }));
    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      const cleanPath = req.path.length > 1 ? req.path.replace(/\/$/, '') : req.path;
      let meta = PAGE_META[cleanPath];
      let image = DEFAULT_OG_IMAGE;
      let status = 200;
      const m = cleanPath.match(/^\/blog\/([a-z0-9-]+)$/);
      if (m) {
        const post = await BlogPost.findOne({ slug: m[1], isPublished: true }).lean();
        if (post) {
          meta = {
            title: `${post.seo?.title || post.title} | Growfinity`,
            description: post.seo?.description || post.excerpt,
          };
          image = post.coverImage?.url || image;
        } else status = 404;
      } else if (!meta) status = 404;
      meta ??= { title: 'Page not found | Growfinity', description: 'The page you are looking for does not exist.' };

      const abs = (u: string) => (u.startsWith('http') ? u : env.siteUrl + u);
      const e = escapeHtml;
      const url = e(env.siteUrl + cleanPath);
      const html = template
        .replace(/<title>.*?<\/title>/, () => `<title>${e(meta.title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*"/, (_, a) => `${a}${e(meta.description)}"`)
        .replace(/(<meta property="og:title" content=")[^"]*"/, (_, a) => `${a}${e(meta.title)}"`)
        .replace(/(<meta property="og:description" content=")[^"]*"/, (_, a) => `${a}${e(meta.description)}"`)
        .replace(/(<meta property="og:image" content=")[^"]*"/, (_, a) => `${a}${e(abs(image))}"`)
        .replace(
          '</head>',
          () => `<link rel="canonical" href="${url}" />\n<meta property="og:url" content="${url}" />\n</head>`,
        );
      res.status(status).type('html').send(html);
    });
  }

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
