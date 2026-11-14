import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { navLinks, site, socials, whatsappUrl } from '@/config/site';
import { serviceCategories } from '@/data/content';
import { Logo } from './Logo';
import { WhatsAppIcon, socialIcons } from './icons';

const Placeholder = () => <span className="text-slate/70">To be added</span>;

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-slate">{site.description}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2.5">
              {socials.map(({ key, label, url }) => {
                const Icon = socialIcons[key];
                return (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow text-ink">Explore</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-slate transition-colors hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="eyebrow text-ink">Services</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {serviceCategories.map((s) => (
              <li key={s.slug}>
                <Link to={`/services#${s.slug}`} className="text-slate transition-colors hover:text-brand">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow text-ink">Contact</h2>
          <ul className="mt-5 space-y-3.5 text-[0.95rem]">
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-brand" aria-hidden="true" />
              {site.email ? (
                <a href={`mailto:${site.email}`} className="text-slate hover:text-brand">
                  {site.email}
                </a>
              ) : (
                <Placeholder />
              )}
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-brand" aria-hidden="true" />
              {site.phone ? (
                <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="text-slate hover:text-brand">
                  {site.phone}
                </a>
              ) : (
                <Placeholder />
              )}
            </li>
            <li className="flex items-center gap-3">
              <WhatsAppIcon className="size-4 shrink-0 text-brand" />
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-brand">
                  Chat on WhatsApp
                </a>
              ) : (
                <Placeholder />
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-slate sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Your Digital Growth Partner</p>
        </div>
      </div>
    </footer>
  );
}
