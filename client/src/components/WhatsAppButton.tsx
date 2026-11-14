import { Link } from 'react-router-dom';
import { whatsappUrl } from '@/config/site';
import { WhatsAppIcon } from './icons';

/**
 * Floating click-to-chat button using the official wa.me link. The number comes from
 * VITE_WHATSAPP_NUMBER. Until it is configured the button routes to the contact form instead.
 */
export function WhatsAppButton() {
  const cls =
    'group fixed bottom-5 right-5 z-40 flex items-center gap-0 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_-8px_rgba(37,211,102,0.85)] focus-visible:-translate-y-1 sm:bottom-7 sm:right-7';

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366] motion-safe:animate-pulse-ring" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap pl-0 text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:pl-5 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pl-5 group-focus-visible:opacity-100">
        {whatsappUrl ? 'Chat on WhatsApp' : 'Contact us'}
      </span>
      <span className="grid size-14 place-items-center">
        <WhatsAppIcon className="size-7" />
      </span>
    </>
  );

  return whatsappUrl ? (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={cls}>
      {inner}
    </a>
  ) : (
    <Link to="/contact" aria-label="Contact us (WhatsApp number not configured yet)" className={cls}>
      {inner}
    </Link>
  );
}
