import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline-light' | 'light' | 'link';

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-[0_10px_28px_-10px_rgba(117,87,232,0.7)]',
  secondary: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/30 text-white hover:bg-white hover:text-navy-900',
  light: 'bg-white text-navy-900 hover:bg-mint',
  link: 'px-0 text-brand hover:text-brand-dark',
};

interface Props {
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  size?: 'md' | 'sm';
  to?: string;
  href?: string;
  external?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', arrow, size = 'md', to, href, external, className, ...rest }: Props) {
  const cls = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
    variant !== 'link' && (size === 'sm' ? 'px-5 py-2.5 text-sm' : 'px-7 py-3.5 text-[0.95rem]'),
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  if (to) return <Link to={to} className={cls}>{content}</Link>;
  if (href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  return <button className={cls} {...rest}>{content}</button>;
}
