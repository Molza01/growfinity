import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, FileText, Search, SearchX } from 'lucide-react';
import { PAGE_META } from '@shared/seo';
import { useFetch } from '@/hooks/useFetch';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { BlogPostSummary, Pagination } from '@/lib/types';
import { cn, formatDate } from '@/lib/utils';
import { PageHero } from '@/components/PageHero';
import { BlogCard, BlogCardSkeleton, CoverPlaceholder } from '@/components/BlogCard';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';

const PAGE_SIZE = 9;

function Featured({ post }: { post: BlogPostSummary }) {
  return (
    <article className="group grid overflow-hidden rounded-[2rem] border border-line bg-white lg:grid-cols-2">
      <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
        {post.coverImage?.url ? (
          <img src={post.coverImage.url} alt="" className="h-full min-h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <CoverPlaceholder className="h-full min-h-64 w-full" />
        )}
      </Link>
      <div className="flex flex-col justify-center p-8 sm:p-12">
        <p className="eyebrow text-brand">Featured</p>
        <div className="mt-4 flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-brand">{post.category}</span>
          <time dateTime={post.publishedAt} className="text-slate">{formatDate(post.publishedAt)}</time>
        </div>
        <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
          <Link to={`/blog/${post.slug}`} className="hover:text-brand">{post.title}</Link>
        </h2>
        <p className="mt-4 leading-relaxed text-slate">{post.excerpt}</p>
        <div className="mt-7">
          <Button to={`/blog/${post.slug}`} variant="link" arrow>Read article</Button>
        </div>
      </div>
    </article>
  );
}

export default function Blog() {
  usePageMeta(PAGE_META['/blog']);
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const q = params.get('q') ?? '';
  const page = Math.max(1, Number(params.get('page')) || 1);

  const [search, setSearch] = useState(q);
  useEffect(() => {
    setSearch(q);
  }, [q]);

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  // Debounce search input into the URL
  useEffect(() => {
    if (search === q) return;
    const t = setTimeout(() => update({ q: search.trim(), page: '' }), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const qs = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
  if (category) qs.set('category', category);
  if (q) qs.set('q', q);

  const list = useFetch<{ data: BlogPostSummary[]; pagination: Pagination }>(`/blog?${qs}`);
  const cats = useFetch<{ data: string[] }>('/blog/categories');

  const posts = list.data?.data ?? [];
  const pagination = list.data?.pagination;
  const filtering = Boolean(category || q);
  const featured = !filtering && page === 1 ? posts[0] : undefined;
  const rest = featured ? posts.slice(1) : posts;

  return (
    <>
      <PageHero eyebrow="Blog" title="Practical thinking on growing your business online" lead="Articles on digital advertising, social media, SEO and web development." />

      <section className="container-x py-16 lg:py-20">
        {/* Controls */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {['', ...(cats.data?.data ?? [])].map((c) => (
              <button
                key={c || 'all'}
                type="button"
                aria-pressed={category === c}
                onClick={() => update({ category: c, page: '' })}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                  category === c ? 'border-ink bg-ink text-white' : 'border-line bg-white text-slate hover:border-ink/40 hover:text-ink',
                )}
              >
                {c || 'All'}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-80">
            <label htmlFor="blog-search" className="sr-only">Search articles</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-slate" aria-hidden="true" />
            <input
              id="blog-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
            />
          </div>
        </div>

        <div className="mt-10" aria-live="polite">
          {list.loading && !list.data ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => <BlogCardSkeleton key={i} />)}
            </div>
          ) : list.error ? (
            <EmptyState icon={FileText} title="We could not load the articles" text={list.error} action={<Button onClick={() => window.location.reload()}>Try again</Button>} />
          ) : posts.length === 0 ? (
            filtering ? (
              <EmptyState
                icon={SearchX}
                title="No articles match your search"
                text="Try a different keyword or clear the filters to see everything."
                action={<Button variant="secondary" onClick={() => update({ category: '', q: '', page: '' })}>Clear filters</Button>}
              />
            ) : (
              <EmptyState
                icon={FileText}
                title="Articles are on the way"
                text="We are preparing our first articles on digital marketing and web development. Check back soon, or get in touch if there is a topic you would like us to cover."
                action={<Button to="/contact" arrow>Contact us</Button>}
              />
            )
          ) : (
            <>
              {featured && <div className="mb-8"><Featured post={featured} /></div>}
              {rest.length > 0 && (
                <div className={cn('grid gap-6 md:grid-cols-2 lg:grid-cols-3', list.loading && 'opacity-60 transition-opacity')}>
                  {rest.map((p) => <BlogCard key={p._id} post={p} />)}
                </div>
              )}
              {pagination && pagination.pages > 1 && (
                <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => update({ page: String(page - 1) })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-40"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" /> Previous
                  </button>
                  <span className="text-sm text-slate">Page {pagination.page} of {pagination.pages}</span>
                  <button
                    type="button"
                    disabled={page >= pagination.pages}
                    onClick={() => update({ page: String(page + 1) })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-40"
                  >
                    Next <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
        {posts.length === 0 && !filtering && !list.loading && !list.error && (
          <p className="mt-8 text-center text-sm text-slate">
            <Link to="/services" className="inline-flex items-center gap-1.5 font-semibold text-brand">
              Meanwhile, explore our services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        )}
      </section>
      <FinalCTA />
    </>
  );
}
