import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { BlogPostSummary } from '@/lib/types';
import { formatDate } from '@/lib/utils';

/** Gradient fallback used when an article has no cover image. */
export function CoverPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-navy-900 ${className}`}>
      <div className="absolute -right-8 -top-10 size-40 rounded-full bg-lilac/50 blur-2xl" />
      <div className="absolute -bottom-12 left-6 size-36 rounded-full bg-sky/40 blur-2xl" />
      <svg viewBox="0 0 200 100" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="100" cy="55" rx="80" ry="26" transform="rotate(-20 100 55)" fill="none" stroke="#8DE3CC" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

export function BlogCard({ post }: { post: BlogPostSummary }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(20,24,46,0.45)]">
      <Link to={`/blog/${post.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        {post.coverImage?.url ? (
          <img src={post.coverImage.url} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <CoverPlaceholder className="aspect-[16/10] w-full" />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-brand">{post.category}</span>
          <time dateTime={post.publishedAt} className="text-slate">
            {formatDate(post.publishedAt)}
          </time>
          {post.isSample && <span className="rounded-full bg-mint-soft px-2.5 py-1 text-ink">Sample</span>}
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug">
          <Link to={`/blog/${post.slug}`} className="transition-colors group-hover:text-brand">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-slate">{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
          Read more
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl border border-line bg-white" aria-hidden="true">
      <div className="aspect-[16/10] bg-paper-2" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-24 rounded-full bg-paper-2" />
        <div className="h-6 w-4/5 rounded bg-paper-2" />
        <div className="h-4 w-full rounded bg-paper-2" />
        <div className="h-4 w-2/3 rounded bg-paper-2" />
      </div>
    </div>
  );
}
