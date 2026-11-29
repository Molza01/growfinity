import { motion } from 'framer-motion';
import { Button } from '../Button';
import { OrbitGraphic } from '../OrbitGraphic';

const headline = ['We', "don't", 'just', 'work', 'for', 'you.'];
const accent = ['We', 'grow', 'with', 'you.'];

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-950 pb-28 pt-14 text-white [clip-path:polygon(0_0,100%_0,100%_calc(100%-3.5rem),0_100%)] md:pt-20 lg:pb-36">
      <div aria-hidden="true" className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <div aria-hidden="true" className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-lilac/25 blur-[120px]" />
      <div aria-hidden="true" className="absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-sky/15 blur-[120px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[0.8rem] font-medium text-mist"
          >
            <span className="size-1.5 rounded-full bg-mint" aria-hidden="true" />
            Digital marketing &amp; web development
          </motion.p>

          <h1 className="mt-7 text-[2.7rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.5rem]">
            {[...headline, ...accent].map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.21, 0.6, 0.35, 1] }}
                className={`mr-[0.25em] inline-block ${i >= headline.length ? 'text-gradient' : ''}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-mist"
          >
            Your business is our business. We manage your ads, guide your lead conversion process and report every two weeks, as partners invested in your growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-9 flex flex-wrap gap-3.5"
          >
            <Button to="/services" arrow>
              Explore Our Services
            </Button>
            <Button to="/contact" variant="outline-light">
              Let&apos;s Talk
            </Button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-12 flex flex-wrap gap-x-7 gap-y-2 text-sm text-mist"
            aria-label="What we do"
          >
            {['Advertising', 'Social media', 'SEO', 'Websites', 'Maintenance'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-mint" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="lg:col-span-5">
          <OrbitGraphic />
        </div>
      </div>
    </section>
  );
}
