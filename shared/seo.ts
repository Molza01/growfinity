export const SITE_NAME = 'Growfinity';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

export interface PageMeta {
  title: string;
  description: string;
}

/** Static page metadata. Used by the React app and injected by the server for crawlers. */
export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Growfinity | Your Digital Growth Partner',
    description:
      'Growfinity helps businesses grow online with digital advertising, social media management, SEO and website development.',
  },
  '/about': {
    title: 'About Growfinity | Digital Marketing & Web Development',
    description:
      'Meet Growfinity: a digital marketing and web development agency helping startups, SMEs and local businesses build a stronger online presence.',
  },
  '/services': {
    title: 'Services | Ads, Social Media, SEO & Websites | Growfinity',
    description:
      'Digital advertising, social media management, SEO optimization and website development for growing businesses.',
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
