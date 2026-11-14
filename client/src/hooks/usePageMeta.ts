import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DEFAULT_OG_IMAGE } from '@shared/seo';

interface Meta {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
}

function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const metaTag = (key: 'name' | 'property', name: string, content: string) =>
  upsert(`meta[${key}="${name}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(key, name);
    return m;
  }, 'content', content);

/** Updates title, description, canonical and Open Graph tags for the current route. */
export function usePageMeta({ title, description, image = DEFAULT_OG_IMAGE, type = 'website' }: Meta) {
  const { pathname } = useLocation();
  useEffect(() => {
    const url = window.location.origin + pathname;
    const img = image.startsWith('http') ? image : window.location.origin + image;
    document.title = title;
    metaTag('name', 'description', description);
    metaTag('property', 'og:title', title);
    metaTag('property', 'og:description', description);
    metaTag('property', 'og:type', type);
    metaTag('property', 'og:url', url);
    metaTag('property', 'og:image', img);
    metaTag('name', 'twitter:card', 'summary_large_image');
    upsert('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.rel = 'canonical';
      return l;
    }, 'href', url);
  }, [title, description, image, type, pathname]);
}
