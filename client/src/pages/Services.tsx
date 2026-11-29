import { useEffect, useState } from 'react';
import { Check, Info } from 'lucide-react';
import { PAGE_META } from '@shared/seo';
import { usePageMeta } from '@/hooks/usePageMeta';
import { serviceCategories } from '@/data/content';
import { cn } from '@/lib/utils';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { serviceVisuals } from '@/components/visuals';
import { FinalCTA } from '@/components/sections/FinalCTA';

const tones = [
  { section: 'bg-paper', visual: 'bg-navy-900 on-dark' },
  { section: 'bg-paper-2', visual: 'bg-gradient-to-br from-brand-soft to-[#DDEBFA]' },
  { section: 'bg-paper', visual: 'bg-white border border-line' },
  { section: 'bg-paper-2', visual: 'bg-mint-soft' },
];

export default function Services() {
  usePageMeta(PAGE_META['/services']);
  const [active, setActive] = useState<string>(serviceCategories[0].slug);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    serviceCategories.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to grow your presence online"
        lead="Four service areas that work on their own or together: advertising, social media, SEO and websites — plus maintenance & support to keep everything running."
      />

      <nav aria-label="Service categories" className="sticky top-16 z-30 border-b border-line bg-paper/90 backdrop-blur md:top-20">
        <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {serviceCategories.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                aria-current={active === s.slug ? 'true' : undefined}
                className={cn(
                  'block rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                  active === s.slug ? 'bg-ink text-white' : 'text-slate hover:bg-ink/5 hover:text-ink',
                )}
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {serviceCategories.map((s, i) => {
        const Visual = serviceVisuals[s.slug];
        const flip = i % 2 === 1;
        return (
          <section key={s.slug} id={s.slug} className={cn('scroll-mt-32 py-20 lg:py-28', tones[i].section)}>
            <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className={cn('lg:col-span-5', flip && 'lg:order-2')}>
                <div className="lg:sticky lg:top-44">
                  <div className={cn('relative mb-8 flex h-56 items-center justify-center overflow-hidden rounded-[2rem] p-8', tones[i].visual)}>
                    {s.slug === 'digital-advertising' ? <Visual className="w-44" /> : <Visual className="w-full max-w-64" />}
                  </div>
                  <p className="eyebrow text-brand">0{i + 1}</p>
                  <h2 className="mt-3 text-4xl font-extrabold">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate">{s.intro}</p>

                  <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-ink">Benefits</h3>
                  <ul className="mt-4 space-y-3">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-ink/85">
                        <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-mint text-navy-900">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9">
                    <Button to={`/contact?service=${s.slug}`} arrow>
                      Enquire about {s.title}
                    </Button>
                  </div>
                </div>
              </Reveal>

              <div className={cn('lg:col-span-7', flip && 'lg:order-1')}>
                <ul className="divide-y divide-line rounded-[2rem] border border-line bg-white">
                  {s.items.map((it) => (
                    <li key={it.name} className="group p-6 transition-colors first:rounded-t-[2rem] last:rounded-b-[2rem] hover:bg-brand-faint sm:p-8">
                      <h3 className="text-xl font-bold transition-colors group-hover:text-brand">{it.name}</h3>
                      <p className="mt-2 leading-relaxed text-slate">{it.description}</p>
                    </li>
                  ))}
                </ul>
                {s.note && (
                  <p className="mt-5 flex gap-3 rounded-2xl bg-brand-soft p-5 text-sm leading-relaxed text-ink/80">
                    <Info className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    {s.note}
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <FinalCTA title="Not sure which service fits?" text="Describe where your business is today and what you want to achieve. We will suggest a sensible place to start." />
    </>
  );
}
