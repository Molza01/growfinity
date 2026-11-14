import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
  center?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, dark, center, className }: Props) {
  return (
    <div className={cn(center && 'mx-auto text-center', 'max-w-2xl', className)}>
      <p className={cn('eyebrow flex items-center gap-3', center && 'justify-center', dark ? 'text-mint' : 'text-brand')}>
        <span className={cn('h-px w-8', dark ? 'bg-mint' : 'bg-brand')} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className={cn('mt-4 text-[2rem] font-extrabold sm:text-[2.6rem]', dark ? 'text-white' : 'text-ink')}>{title}</h2>
      {description && <p className={cn('mt-5 text-lg leading-relaxed', dark ? 'text-mist' : 'text-slate')}>{description}</p>}
    </div>
  );
}
