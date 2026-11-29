/**
 * Central site configuration. Contact details come from environment variables (see .env.example),
 * so nothing is hardcoded. Empty values render as "coming soon" placeholders in the UI.
 */
const env = import.meta.env;

const digitsOnly = (v?: string) => (v ?? '').replace(/\D/g, '');

export const site = {
  name: 'Growfinity',
  legalName: 'Grow Finity Digital Solutions',
  tagline: 'We don’t just work for you. We grow with you.',
  description:
    'Your business is our business. Growfinity manages your ads, guides your lead conversion process and reports every two weeks — digital advertising, social media, SEO, websites and maintenance & support.',
  email: (env.VITE_CONTACT_EMAIL as string | undefined)?.trim() ?? '',
  phone: (env.VITE_CONTACT_PHONE as string | undefined)?.trim() ?? '',
  /** Country code + number, digits only. e.g. 919876543210 */
  whatsappNumber: digitsOnly(env.VITE_WHATSAPP_NUMBER as string | undefined),
  whatsappMessage:
    "Hello! I visited Growfinity Digital Solutions and I'm interested in your services. Could you please share more details?",
};

export const whatsappUrl = site.whatsappNumber
  ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`
  : null;

export type SocialKey = 'instagram' | 'facebook' | 'linkedin' | 'youtube';

export const socials: { key: SocialKey; label: string; url: string }[] = (
  [
    { key: 'instagram', label: 'Instagram', url: env.VITE_SOCIAL_INSTAGRAM },
    { key: 'facebook', label: 'Facebook', url: env.VITE_SOCIAL_FACEBOOK },
    { key: 'linkedin', label: 'LinkedIn', url: env.VITE_SOCIAL_LINKEDIN },
    { key: 'youtube', label: 'YouTube', url: env.VITE_SOCIAL_YOUTUBE },
  ] as { key: SocialKey; label: string; url?: string }[]
)
  .map((s) => ({ ...s, url: (s.url ?? '').trim() }))
  .filter((s) => s.url);

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];
