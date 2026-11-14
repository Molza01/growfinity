import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { useFetch } from '@/hooks/useFetch';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { BlogPostFull, BlogPostSummary } from '@/lib/types';
import { formatDate, readingTime } from '@/lib/utils';
import { ArticleBody } from '@/components/ArticleBody';
import { BlogCard, CoverPlaceholder } from '@/components/BlogCard';
import { Button } from '@/components/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function BlogPost() {
  const { slug } = useParams();
  const { data, loading, error, status } = useFetch<{ data: BlogPostFull; related: BlogPostSummary[] }>(slug ? `/blog/${encodeURIComponent(slug)}` : null);
  const post = data?.data;

  usePageMeta({
    title: post ? `${post.seo?.title || post.title} | Growfinity` : 'Article | Growfinity',
    description: post?.seo?.description || post?.excerpt || 'Read this article on the Growfinity blog.',
    image: post?.coverImage?.url,
    type: 'article',
  });

  if (loading)
    return (
      <div className="container-x max-w-3xl animate-pulse py-24" aria-busy="true">
        <div className="h-5 w-32 rounded bg-paper-2" />
        <div className="mt-6 h-12 w-full rounded bg-paper-2" />
        <div className="mt-3 h-12 w-2/3 rounded bg-paper-2" />
        <div className="mt-10 aspect-[16/9] rounded-3xl bg-paper-2" />
      </div>
    );

  if (error || !post)
    return (
      <div className="container-x max-w-xl py-32 text-center">
        <p className="eyebrow text-brand">{status === 404 ? '404' : 'Error'}</p>
        <h1 className="mt-4 text-4xl font-extrabold">{status === 404 ? 'Article not found' : 'We could not load this article'}</h1>
        <p className="mt-4 text-slate">{status === 404 ? 'It may have been moved or is no longer published.' : error}</p>
        <div className="mt-8"><Button to="/blog" arrow>Back to the blog</Button></div>
      </div>
    );

  return (
    <>
      <article>
        <header className="container-x max-w-4xl pt-14 md:pt-20">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-slate hover:text-brand">
            <ArrowLeft className="size-4" aria-hidden="true" /> All articles
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="rounded-full bg-brand-soft px-3.5 py-1.5 font-semibold text-brand">
              {post.category}
            </Link>
            <time dateTime={post.publishedAt} className="text-slate">{formatDate(post.publishedAt)}</time>
            <span className="flex items-center gap-1.5 text-slate">
              <Clock className="size-4" aria-hidden="true" /> {readingTime(post.content)} min read
            </span>
            {post.isSample && <span className="rounded-full bg-mint-soft px-2.5 py-1 text-xs font-semibold">Sample</span>}
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">{post.title}</h1>
          <p className="mt-6 text-xl leading-relaxed text-slate">{post.excerpt}</p>
          {post.author?.name && <p className="mt-6 text-sm text-slate">By <span className="font-semibold text-ink">{post.author.name}</span></p>}
        </header>

        <div className="container-x mt-12 max-w-5xl">
          {post.coverImage?.url ? (
            <img src={post.coverImage.url} alt={post.coverImage.alt ?? ''} className="aspect-[16/9] w-full rounded-[2rem] object-cover" />
          ) : (
            <CoverPlaceholder className="aspect-[16/7] w-full rounded-[2rem]" />
          )}
        </div>

        <div className="container-x max-w-3xl py-14 md:py-20">
          <ArticleBody content={post.content} />
        </div>
      </article>

      {data.related.length > 0 && (
        <section className="bg-paper-2 py-20" aria-labelledby="related-heading">
          <div className="container-x">
            <h2 id="related-heading" className="text-3xl font-extrabold">Related articles</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.related.map((p) => <BlogCard key={p._id} post={p} />)}
            </div>
          </div>
        </section>
      )}

      <FinalCTA title="Want to talk about your own project?" text="If something in this article applies to your business, we are happy to discuss it." />
    </>
  );
}
