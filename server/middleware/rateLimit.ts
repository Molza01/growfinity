import rateLimit from 'express-rate-limit';
import type { Response } from 'express';

const handler = (message: string) => (_req: unknown, res: Response) =>
  void res.status(429).json({ success: false, message });

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: handler('Too many requests. Please slow down and try again in a few minutes.'),
});

export const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: Number(process.env.CONTACT_RATE_LIMIT) || 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: handler('You have sent several inquiries recently. Please try again later or reach us on WhatsApp.'),
});
