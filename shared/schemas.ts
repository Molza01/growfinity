import { z } from 'zod';

export const SERVICE_OPTIONS = [
  { value: 'digital-advertising', label: 'Digital Advertising' },
  { value: 'social-media-management', label: 'Social Media Management' },
  { value: 'seo-optimization', label: 'SEO Optimization' },
  { value: 'website-development', label: 'Website Development' },
  { value: 'not-sure', label: 'Not sure yet / Something else' },
] as const;

const serviceValues = SERVICE_OPTIONS.map((s) => s.value) as [string, ...string[]];

/** Shared by the React form and the Express API so both validate identically. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  email: z.email('Please enter a valid email address').max(160, 'Email is too long'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-().]{7,20}$/, 'Please enter a valid phone number'),
  company: z.string().trim().max(120, 'Company name is too long').optional(),
  service: z.enum(serviceValues, { error: 'Please choose a service' }),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little more (at least 10 characters)')
    .max(3000, 'Message is too long (3000 characters max)'),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
