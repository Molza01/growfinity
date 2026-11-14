import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, text, action }: Props) {
  return (
    <div className="rounded-3xl border border-dashed border-ink/20 bg-white/60 px-6 py-16 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-2xl font-bold">{title}</h3>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate">{text}</p>
      {action && <div className="mt-7 flex justify-center">{action}</div>}
    </div>
  );
}
