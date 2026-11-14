import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { serviceCategories } from '@/data/content';
import { cn } from '@/lib/utils';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { AdsVisual, SeoVisual, SocialVisual, WebVisual } from '../visuals';

const chips = {
  'digital-advertising': ['Meta Ads', 'Google Ads', 'YouTube Ads', 'ChatGPT Ads'],
  'website-development': ['Business', 'E-commerce', 'Healthcare', 'Hospitality'],
} as const;

function Tile({ slug, className, tone, children }: { slug: string; className: string; tone: string; children: React.ReactNode }) {
  const cat = serviceCategories.find((s) => s.slug === slug)!;
  const dark = tone.includes('navy');
  return (
    <Link
      to={`/services#${slug}`}
      className={cn(
        'group relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-32px_rgba(20,24,46,0.55)] sm:p-9',
        dark && 'on-dark',
        tone,
        className,
      )}
    >
      <div className="relative z-10 flex items-start justify-between gap-6">
        <span className={cn('grid size-12 place-items-center rounded-2xl', dark ? 'bg-white/10 text-mint' : 'bg-white text-brand shadow-sm')}>
          <cat.icon className="size-6" aria-hidden="true" />
        </span>
        <span className={cn('grid size-10 place-items-center rounded-full border transition-all group-hover:rotate-45', dark ? 'border-white/25' : 'border-ink/20')}>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
      <div className="relative z-10 mt-16 max-w-md">
        <h3 className="text-[1.7rem] font-extrabold sm:text-3xl">{cat.title}</h3>
        <p className={cn('mt-3 leading-relaxed', dark ? 'text-mist' : 'text-ink/70')}>{cat.short}</p>
        {children}
      </div>
    </Link>
  );
}

const Chips = ({ items }: { items: readonly string[] }) => (
  <ul className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
    {items.map((c) => (
      <li key={c} className="rounded-full border border-current/25 px-3 py-1.5 opacity-90">
        {c}
      </li>
    ))}
  </ul>
);

export function ServicesBento() {
  return (
    <section className="bg-paper-2 py-24 lg:py-32" id="services-overview">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="What we do" title="Four ways we help you grow" />
          <p className="max-w-sm leading-relaxed text-slate">
            Pick one service or combine them. Each is delivered with a clear scope, so you know what you are getting.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Tile slug="digital-advertising" tone="bg-navy-900 text-white" className="h-full">
              <AdsVisual className="pointer-events-none absolute -right-10 -top-24 z-0 w-64 opacity-70 sm:-right-4 sm:w-72" />
              <Chips items={chips['digital-advertising']} />
            </Tile>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <Tile slug="social-media-management" tone="bg-gradient-to-br from-brand-soft to-[#DDEBFA] text-ink" className="h-full">
              <SocialVisual className="pointer-events-none absolute right-4 top-20 z-0 w-64 scale-90 sm:right-8" />
            </Tile>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-5">
            <Tile slug="seo-optimization" tone="border border-line bg-white text-ink" className="h-full">
              <SeoVisual className="pointer-events-none absolute right-8 top-24 z-0 w-40 sm:w-48" />
            </Tile>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-7">
            <Tile slug="website-development" tone="bg-mint-soft text-ink" className="h-full">
              <WebVisual className="pointer-events-none absolute -right-6 top-14 z-0 w-64 rotate-3 sm:right-6 sm:w-72" />
              <Chips items={chips['website-development']} />
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
