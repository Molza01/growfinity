import { Check } from 'lucide-react';
import { caseStudy } from '@/data/content';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

export function SuccessStory() {
  return (
    <section className="container-x py-24 lg:py-32">
      <Reveal>
        <SectionHeading eyebrow="Featured case study" title={caseStudy.title} />
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="on-dark relative h-full overflow-hidden rounded-[2rem] bg-navy-900 p-9 text-white sm:p-12">
            <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-brand/40 blur-3xl" />
            <p className="eyebrow relative text-mint">Client</p>
            <h3 className="relative mt-3 font-display text-3xl font-extrabold">{caseStudy.client}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-mist">{caseStudy.industry}</p>

            <h4 className="relative mt-10 text-sm font-bold uppercase tracking-wider text-mint">The challenge</h4>
            <p className="relative mt-3 leading-relaxed text-mist">{caseStudy.challenge}</p>

            <div className="relative mt-10 rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="font-display text-4xl font-extrabold text-gradient">{caseStudy.headlineStat}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{caseStudy.headlineStatLabel}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="flex h-full flex-col justify-center rounded-[2rem] bg-gradient-to-br from-brand-soft to-mint-soft p-9 sm:p-12">
            <p className="eyebrow text-brand">Success story</p>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">A stronger digital presence</h3>
            <ul className="mt-8 space-y-4">
              {caseStudy.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 font-medium text-ink/85">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint text-navy-900">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
