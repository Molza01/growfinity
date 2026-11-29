import { successStats } from '@/data/content';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

export function StatsBand() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-950 py-20 text-white lg:py-24">
      <div aria-hidden="true" className="absolute -left-32 top-0 size-[26rem] rounded-full bg-lilac/15 blur-[120px]" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 size-[26rem] rounded-full bg-mint/10 blur-[120px]" />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Business growth"
            title="Numbers from real campaigns"
            description="We optimise for customers, not just clicks. These are results we have delivered for clients."
          />
        </Reveal>
        <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {successStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="border-t-2 border-mint/60 pt-5">
                <dd className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">{s.value}</dd>
                <dt className="mt-3 text-[0.95rem] leading-relaxed text-mist">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
