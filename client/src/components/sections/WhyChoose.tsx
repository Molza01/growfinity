import { whyChoose } from '@/data/content';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

export function WhyChoose() {
  return (
    <section className="container-x grid gap-12 py-24 lg:grid-cols-12 lg:gap-20 lg:py-32">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <SectionHeading
            eyebrow="Why Growfinity"
            title="A partner, not just a service provider"
            description="Here is how we approach every project, whatever the size."
          />
        </div>
      </div>

      <ol className="lg:col-span-8">
        {whyChoose.map((item, i) => (
          <Reveal key={item.title}>
            <li className="group grid grid-cols-[3.5rem_1fr] gap-5 border-t border-line py-8 last:border-b sm:grid-cols-[5rem_1fr] sm:gap-8">
              <span className="font-display text-4xl font-extrabold text-brand/25 transition-colors group-hover:text-brand sm:text-5xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-2xl font-bold transition-colors group-hover:text-brand">{item.title}</h3>
                <p className="mt-2.5 max-w-xl leading-relaxed text-slate">{item.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
