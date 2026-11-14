import { Router } from 'express';
import { contactSchema } from '@shared/schemas';
import { validateBody } from '../middleware/validate';
import { contactLimiter } from '../middleware/rateLimit';
import { createInquiry } from '../controllers/contact.controller';
import { getPost, listCategories, listPosts } from '../controllers/blog.controller';
import { getProject, listProjects } from '../controllers/project.controller';

const router = Router();

router.get('/health', (_req, res) => void res.json({ success: true, status: 'ok' }));
router.post('/contact', contactLimiter, validateBody(contactSchema), createInquiry);
router.get('/blog', listPosts);
router.get('/blog/categories', listCategories);
router.get('/blog/:slug', getPost);
router.get('/projects', listProjects);
router.get('/projects/:slug', getProject);

export default router;
