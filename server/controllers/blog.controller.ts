import type { Request, Response } from 'express';
import { BlogPost } from '../models/BlogPost';
import { escapeRegex } from '../utils/slug';

const published = () => ({ isPublished: true, publishedAt: { $lte: new Date() } });
const LIST_FIELDS = '-content -__v';

export async function listPosts(req: Request, res: Response) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 9));
  const filter: Record<string, any> = published();
  if (typeof req.query.category === 'string' && req.query.category) filter.category = req.query.category;
  if (typeof req.query.q === 'string' && req.query.q.trim()) {
    const rx = new RegExp(escapeRegex(req.query.q.trim().slice(0, 80)), 'i');
    filter.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }];
  }
  const [data, total] = await Promise.all([
    BlogPost.find(filter)
      .select(LIST_FIELDS)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    BlogPost.countDocuments(filter),
  ]);
  res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function listCategories(_req: Request, res: Response) {
  const data = (await BlogPost.distinct('category', published())).sort();
  res.json({ success: true, data });
}

export async function getPost(req: Request, res: Response) {
  const post = await BlogPost.findOne({ slug: req.params.slug, ...published() })
    .select('-__v')
    .lean();
  if (!post) return void res.status(404).json({ success: false, message: 'Article not found.' });
  const related = await BlogPost.find({ ...published(), category: post.category, _id: { $ne: post._id } })
    .select(LIST_FIELDS)
    .sort({ publishedAt: -1 })
    .limit(3)
    .lean();
  res.json({ success: true, data: post, related });
}
