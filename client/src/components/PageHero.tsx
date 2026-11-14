import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}

/** Compact dark hero shared by inner pages. */
export function PageHero({ eyebrow, title, lead, children }: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-950 pb-20 pt-16 text-white md:pb-24 md:pt-24">
      <div aria-hidden="true" className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_80%_30%,black,transparent_65%)]" />
      <div aria-hidden="true" className="absolute -right-32 -top-48 size-[28rem] rounded-full bg-lilac/20 blur-[110px]" />
      <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -bottom-24 right-[-6rem] hidden w-[26rem] opacity-60 md:block">
        <defs>
          <linearGradient id="ph" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#C48CF7" />
            <stop offset="0.55" stopColor="#6BBDE0" />
            <stop offset="1" stopColor="#8DE3CC" />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="210" rx="170" ry="70" transform="rotate(-24 200 210)" fill="none" stroke="url(#ph)" strokeWidth="6" />
        <ellipse cx="200" cy="210" rx="120" ry="48" transform="rotate(-24 200 210)" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="1.5" />
      </svg>
      <div className="container-x relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow flex items-center gap-3 text-mint"
        >
          <span className="h-px w-8 bg-mint" aria-hidden="true" />
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-5 max-w-3xl text-[2.4rem] font-extrabold sm:text-5xl lg:text-[3.6rem]"
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-mist"
          >
            {lead}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
