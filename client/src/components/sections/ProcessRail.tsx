import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { processSteps } from '@/data/content';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

export function ProcessRail() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section className="on-dark relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute -left-40 top-0 size-[30rem] rounded-full bg-brand/20 blur-[130px]" />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading dark eyebrow="How we work" title="From first conversation to ongoing support" description="A simple five-step process, so you always know what happens next." />
        </Reveal>

        <ol ref={ref} className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* Track + progress: vertical on mobile, horizontal on desktop */}
          <span aria-hidden="true" className="absolute bottom-3 left-[1.375rem] top-3 w-px bg-white/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.375rem] lg:h-px lg:w-auto" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-3 left-[1.375rem] top-3 w-px origin-top bg-gradient-to-b from-lilac to-mint lg:hidden"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute left-0 right-0 top-[1.375rem] hidden h-px origin-left bg-gradient-to-r from-lilac via-sky to-mint lg:block"
          />

          {processSteps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[2.75rem_1fr] gap-5 lg:block">
              <span className="relative z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-navy-950 font-display text-sm font-bold text-mint">
                {i + 1}
              </span>
              <div className="lg:mt-7">
                <h3 className="text-xl font-bold leading-snug">{s.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-mist">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
