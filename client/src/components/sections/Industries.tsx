import { industries } from '@/data/content';
import { cn } from '@/lib/utils';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

const styles = [
  'bg-navy-900 text-white',
  'border border-ink/20 text-ink hover:bg-white',
  'bg-brand-soft text-brand-dark',
  'bg-mint text-navy-900',
  'border border-ink/20 text-ink hover:bg-white',
  'bg-white text-ink border border-line',
];

export function Industries() {
  return (
    <section className="container-x py-24 lg:py-32">
      <Reveal>
        <SectionHeading center eyebrow="Industries we serve" title="Built for businesses like yours" description="Different sectors need different messages. We adapt the approach to your audience." />
      </Reveal>
      <ul className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-3.5 sm:gap-4">
        {industries.map(({ name, icon: Icon }, i) => (
          <Reveal key={name} delay={i * 0.06}>
            <li
              className={cn(
                'flex items-center gap-3 rounded-full px-6 py-4 font-display text-lg font-bold transition-all duration-300 hover:-translate-y-1 sm:px-8 sm:py-5 sm:text-2xl',
                styles[i % styles.length],
              )}
            >
              <Icon className="size-5 sm:size-6" aria-hidden="true" />
              {name}
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
