import { useFetch } from '@/hooks/useFetch';
import type { BlogPostSummary, Pagination } from '@/lib/types';
import { BlogCard, BlogCardSkeleton } from '../BlogCard';
import { Button } from '../Button';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

/** Latest articles from the API. The section stays hidden until there is something to show. */
export function BlogPreview() {
  const { data, loading, error } = useFetch<{ data: BlogPostSummary[]; pagination: Pagination }>('/blog?limit=3');
  const posts = data?.data ?? [];
  if (!loading && (error || posts.length === 0)) return null;

  return (
    <section className="container-x py-24 lg:py-32">
      <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="From the blog" title="Latest articles" />
        <Button to="/blog" variant="secondary" arrow>
          View all articles
        </Button>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? [0, 1, 2].map((i) => <BlogCardSkeleton key={i} />)
          : posts.map((p) => (
              <Reveal key={p._id}>
                <BlogCard post={p} />
              </Reveal>
            ))}
      </div>
    </section>
  );
}
