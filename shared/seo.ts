export const SITE_NAME = 'Growfinity';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

export interface PageMeta {
  title: string;
  description: string;
}

/** Static page metadata. Used by the React app and injected by the server for crawlers. */
export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Growfinity | We Don’t Just Work For You. We Grow With You.',
    description:
      'Your business is our business. Growfinity manages your ads, guides your lead conversion process and reports bi-weekly — digital advertising, social media, SEO, websites and maintenance & support.',
  },
  '/about': {
    title: 'About Growfinity | Your Growth Is Our Growth',
    description:
      'Meet Growfinity: a digital marketing and web development agency working as your growth partner, not just a vendor. Outcome-first campaigns, bi-weekly reports, websites and maintenance & support.',
  },
  '/services': {
    title: 'Services | Ads, Social Media, SEO & Websites | Growfinity',
    description:
      'Meta ads (Facebook, Instagram, WhatsApp & Threads), Google, YouTube, ChatGPT and LinkedIn advertising, social media management with day-wise content and festive posts, SEO optimization, custom website development and maintenance & support.',
  },
  '/blog': {
    title: 'Blog | Growfinity',
    description: 'Practical articles on digital advertising, social media, SEO and web development.',
  },
  '/contact': {
    title: 'Contact Growfinity | Start a Conversation',
    description: 'Tell us about your project. Share your requirements and we will get back to you with the next steps.',
  },
};

export const STATIC_PATHS = Object.keys(PAGE_META);
