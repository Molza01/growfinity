import { Link } from 'react-router-dom';
import mark from '@/assets/logo-mark.jpg';

/**
 * Official mark from the supplied logo file. The source is a JPEG on an off-white background,
 * so it is blended with `multiply` and must only sit on light surfaces.
 * Replace logo-mark.jpg with a transparent SVG/PNG when available to use it on dark backgrounds.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" aria-label="Growfinity, home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src={mark} alt="" width={610} height={410} className="h-9 w-auto mix-blend-multiply" />
      <span className="font-display text-[1.4rem] font-extrabold tracking-tight text-ink">Growfinity</span>
    </Link>
  );
}
