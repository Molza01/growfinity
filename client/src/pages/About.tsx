import { Check, Compass, Target, Users } from 'lucide-react';
import { socialIcons } from '@/components/icons';
import { PAGE_META } from '@shared/seo';
import { usePageMeta } from '@/hooks/usePageMeta';
import { approach, whyChoose } from '@/data/content';
import { team } from '@/config/team';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { StatsBand } from '@/components/sections/StatsBand';

export default function About() {
  usePageMeta(PAGE_META['/about']);
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>We don&rsquo;t just work for you. We grow with you.</>}
        lead="Your business is our business. We manage your ads, guide your lead conversion process and report every two weeks, as partners invested in your growth."
      />

      {/* Who we are */}
      <section className="container-x grid gap-12 py-24 lg:grid-cols-12 lg:gap-20 lg:py-28">
        <Reveal className="lg:col-span-5">
          <SectionHeading eyebrow="Who we are" title="Marketing and web development, under one roof" />
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-[1.05rem] leading-relaxed text-slate lg:col-span-7">
          <p>
            Growfinity (Grow Finity Digital Solutions) is a digital marketing and web development agency. We offer digital advertising, social media management, SEO optimization, website development and ongoing maintenance &amp; support.
          </p>
          <p>
            When we handle all your platforms, your business is our business too. Your growth is our growth. Our clients come to us because they want a stronger presence online and would rather grow with one invested partner than coordinate several vendors.
          </p>
          <p>
            We follow an outcome-first methodology: we understand your business outcomes before spending a rupee of ad budget, aligning every campaign with qualified leads and conversions — and we report every two weeks so you always know what is working.
          </p>
        </Reveal>
      </section>

      <StatsBand />

      {/* Mission and vision */}
      <section className="container-x grid gap-5 pb-24 md:grid-cols-2 lg:pb-28">
        <Reveal>
          <div className="on-dark relative h-full overflow-hidden rounded-[2rem] bg-navy-900 p-9 text-white sm:p-12">
            <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-brand/40 blur-3xl" />
            <Target className="relative size-9 text-mint" aria-hidden="true" />
            <h2 className="relative mt-8 text-3xl font-extrabold">Our mission</h2>
            <p className="relative mt-4 text-lg leading-relaxed text-mist">
              To help businesses build a clear, credible and growing online presence through well-planned marketing and well-built websites.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-soft to-mint-soft p-9 sm:p-12">
            <Compass className="size-9 text-brand" aria-hidden="true" />
            <h2 className="mt-8 text-3xl font-extrabold">Our vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              To be the digital growth partner that growing businesses think of first when they are ready to take their online presence seriously.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Approach */}
      <section className="bg-paper-2 py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our approach" title="How we like to work" />
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="border-t-2 border-brand pt-5">
                  <h3 className="text-xl font-bold">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="container-x grid gap-12 py-24 lg:grid-cols-12 lg:gap-20 lg:py-28">
        <Reveal className="lg:col-span-5">
          <SectionHeading eyebrow="Why work with us" title="What you can expect from Growfinity" />
          <div className="mt-8">
            <Button to="/services" variant="secondary" arrow>
              See our services
            </Button>
          </div>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {whyChoose.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <li className="h-full rounded-2xl border border-line bg-white p-6">
                <span className="grid size-8 place-items-center rounded-full bg-mint text-navy-900">
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{w.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Team */}
      <section className="bg-paper-2 py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Team" title="The people behind the work" />
          </Reveal>
          <div className="mt-12">
            {team.length === 0 ? (
              <EmptyState
                icon={Users}
                title="Team profiles coming soon"
                text="We will introduce the people behind Growfinity here. In the meantime, you are welcome to get in touch with us directly."
                action={<Button to="/contact" arrow>Contact us</Button>}
              />
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {team.map((m) => (
                  <li key={m.name} className="overflow-hidden rounded-3xl border border-line bg-white">
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
                    ) : (
                      <div aria-hidden="true" className="grid aspect-square place-items-center bg-gradient-to-br from-brand-soft to-mint-soft font-display text-5xl font-extrabold text-brand">
                        {m.name.charAt(0)}
                      </div>
                    )}
                    <div className="p-5">
                      <h3 className="text-lg font-bold">{m.name}</h3>
                      <p className="text-sm font-medium text-brand">{m.role}</p>
                      {m.bio && <p className="mt-2 text-sm leading-relaxed text-slate">{m.bio}</p>}
                      {m.linkedin && (
                        <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="mt-3 inline-block text-slate hover:text-brand">
                          <socialIcons.linkedin className="size-5" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
