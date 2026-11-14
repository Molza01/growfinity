import { Clock, Mail, Phone } from 'lucide-react';
import { PAGE_META } from '@shared/seo';
import { usePageMeta } from '@/hooks/usePageMeta';
import { site, socials, whatsappUrl } from '@/config/site';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
import { WhatsAppIcon, socialIcons } from '@/components/icons';

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-slate">{label}</p>
        <div className="mt-0.5 font-medium text-ink">{children}</div>
      </div>
    </li>
  );
}

const soon = <span className="text-slate/70">To be added</span>;

export default function Contact() {
  usePageMeta(PAGE_META['/contact']);
  return (
    <>
      <PageHero eyebrow="Contact us" title="Tell us about your project" lead="Share what you are looking for and we will get back to you with sensible next steps. No pressure, no jargon." />

      <section className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <Reveal className="lg:col-span-5">
          <h2 className="text-3xl font-extrabold">Get in touch</h2>
          <p className="mt-4 leading-relaxed text-slate">
            Use the form, or reach us directly. The more you tell us about your business and goals, the more useful our reply will be.
          </p>

          <ul className="mt-10 space-y-7">
            <Row icon={<Mail className="size-5" aria-hidden="true" />} label="Email">
              {site.email ? <a href={`mailto:${site.email}`} className="hover:text-brand">{site.email}</a> : soon}
            </Row>
            <Row icon={<WhatsAppIcon className="size-5" />} label="WhatsApp">
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Start a WhatsApp chat</a>
              ) : soon}
            </Row>
            <Row icon={<Phone className="size-5" aria-hidden="true" />} label="Phone">
              {site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="hover:text-brand">{site.phone}</a> : soon}
            </Row>
            <Row icon={<Clock className="size-5" aria-hidden="true" />} label="Social media">
              {socials.length ? (
                <ul className="mt-1 flex gap-2.5">
                  {socials.map(({ key, label, url }) => {
                    const Icon = socialIcons[key];
                    return (
                      <li key={key}>
                        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full border border-ink/15 hover:border-brand hover:bg-brand hover:text-white">
                          <Icon className="size-[18px]" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <span className="text-slate/70">Profiles coming soon</span>
              )}
            </Row>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
