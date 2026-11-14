import { Check } from 'lucide-react';
import { Button } from '../Button';
import { Reveal } from '../Reveal';

const points = [
  'One team for ads, social media, SEO and web',
  'Clear, plain-language communication',
  'Plans sized to your goals and budget',
];

export function AboutIntro() {
  return (
    <section className="container-x grid gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
      <Reveal className="lg:col-span-6">
        <p className="eyebrow flex items-center gap-3 text-brand">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          Who we are
        </p>
        <h2 className="mt-5 text-[2.2rem] font-extrabold leading-[1.08] sm:text-5xl">
          We help businesses be found, be noticed and <span className="text-brand">be chosen</span> online.
        </h2>
      </Reveal>

      <Reveal delay={0.12} className="space-y-6 text-[1.05rem] leading-relaxed text-slate lg:col-span-6 lg:pt-3">
        <p>
          Growfinity is a digital marketing and web development agency. We work with startups, small and mid-sized businesses and growing organisations that want a stronger online presence but do not have the time or an in-house team to build it.
        </p>
        <p>
          Advertising, social media, search visibility and websites are often handled by different people. We bring them together, so your message stays consistent from the first ad someone sees to the website they land on.
        </p>
        <ul className="space-y-3 pt-2">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 font-medium text-ink">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint text-navy-900">
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="pt-3">
          <Button to="/about" variant="link" arrow>
            More about Growfinity
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
