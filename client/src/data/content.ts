import { Briefcase, Code, HeartPulse, Megaphone, Rocket, Search, Share2, ShoppingBag, Store, UtensilsCrossed } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type ServiceSlug = 'digital-advertising' | 'social-media-management' | 'seo-optimization' | 'website-development';

export interface ServiceCategory {
  slug: ServiceSlug;
  title: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  items: { name: string; description: string }[];
  benefits: string[];
  note?: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'digital-advertising',
    title: 'Digital Advertising',
    short: 'Paid campaigns that reach people already interested in what you offer, with tracking that shows where the budget goes.',
    intro:
      'Paid campaigns put your business in front of the right people at the right moment. We plan, launch and refine them so your budget works harder over time.',
    icon: Megaphone,
    items: [
      {
        name: 'Meta Ads (Facebook, Instagram, WhatsApp & Threads)',
        description: 'Campaigns across the whole Meta family — Facebook, Instagram, WhatsApp and Threads — built around your audience, offer and budget, with creative and copy tested against each other.',
      },
      {
        name: 'Google Ads',
        description: 'Search and display campaigns that reach people at the moment they are looking for what you provide.',
      },
      {
        name: 'YouTube Ads',
        description: 'Video ad placements for awareness and consideration, using video creative supplied or approved by you.',
      },
      {
        name: 'ChatGPT Ads',
        description: 'Advertising on ChatGPT, subject to advertiser eligibility and platform availability. We will tell you plainly whether your business qualifies.',
      },
      {
        name: 'LinkedIn Marketing & Page Management',
        description: 'Ads and content that reach HR, admin managers and corporate decision-makers. We manage your LinkedIn page with a day-wise content calendar: regular posts written, designed and published on schedule, plus special festive and occasion posts with proper captions, hashtags and creatives made for the moment.',
      },
      {
        name: 'Creatives & Analytics',
        description: 'Designed creatives, lead tracking and clear marketing reports that show what is working.',
      },
    ],
    benefits: ['Clear goals and a budget you control', 'Targeting matched to your real customers', 'Regular reporting in plain language', 'Ongoing optimisation, not set and forget'],
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    short: 'A consistent, on-brand presence on the platforms your customers use, from posters to captions to scheduling.',
    intro:
      'A steady, professional social presence builds trust over time. We handle the planning, design, writing and publishing so your accounts stay active and on brand.',
    icon: Share2,
    items: [
      { name: 'Instagram Account Management', description: 'Content planning, publishing and upkeep for your Instagram profile.' },
      { name: 'Facebook Page Management', description: 'Regular, well-presented posts and page upkeep for your Facebook audience.' },
      { name: 'WhatsApp & Threads Presence', description: 'Messaging-ready content for WhatsApp broadcasts and Threads posts, kept consistent with your other channels.' },
      { name: 'LinkedIn Profile Management', description: 'A clear, credible personal profile for founders and leaders in B2B settings.' },
      { name: 'LinkedIn Company Page Management', description: 'Company page run with a day-wise content calendar: planned posts published on schedule, so your page stays active and professional.' },
      { name: 'Festive & Occasion Posts', description: 'Special posters and ads for festivals and important days, complete with proper captions, hashtags and content planned around the calendar.' },
      { name: 'Social Media Poster Creation', description: 'Posters and post designs that follow your brand and make the message clear.' },
      { name: 'Static Image & Creative Design', description: 'Custom static creatives for posts, announcements, offers and campaigns.' },
      { name: 'Caption & Content Writing', description: 'Captions and written content in a tone that suits your business and audience.' },
      { name: 'Content Publishing & Scheduling', description: 'Posts scheduled and published on a consistent calendar.' },
    ],
    benefits: ['Consistent posting without the daily effort', 'Designs and copy that match your brand', 'A professional tone suited to B2B audiences', 'More of your time back for running the business'],
    note: 'Our social media service currently focuses on static images, posters and written content. Regular video production is not part of this offering.',
  },
  {
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    short: 'Make your website easier to find for the searches that matter to your business.',
    intro:
      'When customers search for what you offer, your website should be among the results they see. We improve the technical and content foundations that help search engines understand and surface your site.',
    icon: Search,
    items: [
      { name: 'Search Engine Optimization', description: 'A practical plan to improve how your business appears for relevant searches.' },
      { name: 'Website SEO Optimization', description: 'Fixes and improvements to site structure, speed, metadata and on-page content.' },
      { name: 'Search Visibility Improvement', description: 'Focused work on the pages and topics that can bring you more of the right visitors.' },
    ],
    benefits: ['Be found by people already searching', 'A technically sound, fast website', 'Content aligned with what customers look for', 'Realistic expectations: SEO is gradual, and we say so'],
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    short: 'Fast, responsive websites built around your business, from simple company sites to full online stores.',
    intro:
      'Your website is often the first real impression of your business. We design and build sites that are clear, quick and ready to grow with you.',
    icon: Code,
    items: [
      { name: 'Business Website Development', description: 'A professional website that presents your company, services and contact details clearly.' },
      { name: 'Custom Website Development', description: 'Tailored design and functionality for requirements that templates cannot meet.' },
      { name: 'E-commerce Website Development', description: 'Online stores with product catalogues, carts and checkout built for easy management.' },
      { name: 'Healthcare Website Development', description: 'Clear, trustworthy websites for clinics and health practitioners, with patient-friendly information and contact options.' },
      { name: 'Restaurant & Hotel Website Development', description: 'Appealing sites for menus, rooms, bookings and enquiries.' },
      { name: 'Website Maintenance & Support', description: 'Ongoing updates, fixes and support so your site stays secure and current.' },
    ],
    benefits: ['Responsive on phones, tablets and desktops', 'Built to be search-friendly from day one', 'Easy to extend as your business grows', 'Support available after launch'],
  },
];

export const whyChoose = [
  { title: 'Partnership, not vendor', text: 'When we handle all your platforms, your business is our business too. Your growth is our growth.' },
  { title: 'Outcome-first methodology', text: 'We understand your business outcomes before spending a rupee of ad budget, aligning every campaign with qualified leads and conversions.' },
  { title: 'Built for conversions', text: 'We optimise for customers, not just clicks — like the 3.8% form conversion rate we achieved for a client, up from a ~1.2% baseline.' },
  { title: 'Bi-weekly reporting, total transparency', text: 'Every two weeks you see what is working, what is not, and what we scale next: enquiry volume, lead quality, ad spend and next actions.' },
  { title: 'Creative execution', text: 'Posters, ad creatives and web layouts that look considered and carry your brand, not generic templates.' },
];

export const processSteps = [
  { title: 'Run Targeted Campaigns', text: 'Reach the right audience with Google, Meta, YouTube and LinkedIn ads.' },
  { title: 'Qualify Leads', text: 'Filter genuinely interested prospects while your ads run, so your sales team talks to real buyers.' },
  { title: 'Lead Conversion Process', text: 'We guide your team on a clear follow-up process to turn leads into customers.' },
  { title: 'Track & Report', text: 'Clear bi-weekly reports with actionable insights on enquiries, lead quality and spend.' },
  { title: 'Convert & Grow', text: 'Turn qualified leads into paying customers and scale what works.' },
];

export const successStats = [
  { value: '+139%', label: 'Organic impressions growth (3.4x) in just 1 week' },
  { value: '3.8%', label: 'Form conversion rate, up from a ~1.2% baseline' },
  { value: '16.11%', label: 'Google Ads CTR with 58.9% higher session engagement' },
  { value: '30', label: 'Leads generated in a single day through Meta Ads' },
];

export const caseStudy = {
  client: 'Softberry',
  industry: 'Corporate Gifting, Printing, Branding & Business Solutions',
  title: 'Corporate Lead Generation',
  challenge:
    'Softberry wanted to strengthen its online presence, reach potential corporate customers and generate business enquiries for its corporate gifting and business solutions.',
  headlineStat: '30 leads',
  headlineStatLabel: 'Generated in a single day through Meta Ads',
  outcomes: [
    '+139% organic impressions growth (3.4x) in just 1 week',
    '3.8% form conversion rate, up from a ~1.2% baseline',
    '16.11% Google Ads CTR with 58.9% higher session engagement',
    '30 leads generated in a single day through Meta Ads',
  ],
};

export const industries: { name: string; icon: LucideIcon }[] = [
  { name: 'Startups', icon: Rocket },
  { name: 'Healthcare', icon: HeartPulse },
  { name: 'Restaurants & Hospitality', icon: UtensilsCrossed },
  { name: 'E-commerce', icon: ShoppingBag },
  { name: 'Professional Services', icon: Briefcase },
  { name: 'Local Businesses', icon: Store },
];

export const approach = [
  { title: 'Listen first', text: 'Good work starts with understanding the business, its customers and what success looks like.' },
  { title: 'Plan before producing', text: 'We agree on scope, channels and priorities up front, so effort goes where it matters.' },
  { title: 'Keep it clear', text: 'Plain language, honest expectations and no jargon-heavy reports.' },
  { title: 'Keep improving', text: 'Launch is the start. We review how things perform and refine from there.' },
];

export const projectTypeLabels: Record<string, string> = {
  website: 'Website',
  'ad-campaign': 'Ad campaign',
  'social-creative': 'Social creatives',
  'case-study': 'Case study',
};
