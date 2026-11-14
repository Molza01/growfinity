import type { Request, Response } from 'express';
import { Project, PROJECT_TYPES } from '../models/Project';

export async function listProjects(req: Request, res: Response) {
  const filter: Record<string, any> = { isPublished: true };
  const type = String(req.query.type ?? '');
  if ((PROJECT_TYPES as readonly string[]).includes(type)) filter.type = type;
  const data = await Project.find(filter).select('-__v').sort({ order: 1, completedAt: -1 }).limit(48).lean();
  res.json({ success: true, data });
}

export async function getProject(req: Request, res: Response) {
  const data = await Project.findOne({ slug: req.params.slug, isPublished: true }).select('-__v').lean();
  if (!data) return void res.status(404).json({ success: false, message: 'Project not found.' });
  res.json({ success: true, data });
}
