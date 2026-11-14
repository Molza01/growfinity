export interface Image {
  url?: string;
  alt?: string;
}

export interface BlogPostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags?: string[];
  coverImage?: Image;
  author?: { name?: string };
  publishedAt: string;
  isSample?: boolean;
}

export interface BlogPostFull extends BlogPostSummary {
  content: string;
  seo?: { title?: string; description?: string };
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  type: 'website' | 'ad-campaign' | 'social-creative' | 'case-study';
  summary: string;
  clientName?: string;
  services?: string[];
  coverImage?: Image;
  liveUrl?: string;
}
