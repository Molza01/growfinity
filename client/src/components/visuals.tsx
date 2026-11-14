/** Decorative CSS illustrations for the four service categories. All aria-hidden. */

export function AdsVisual({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      {[100, 74, 48].map((s, i) => (
        <span
          key={s}
          className="absolute rounded-full border border-white/25"
          style={{
            width: `${s}%`,
            height: `${s}%`,
            top: `${(100 - s) / 2}%`,
            left: `${(100 - s) / 2}%`,
            background: i === 2 ? 'linear-gradient(135deg,#7557E8,#6BBDE0)' : undefined,
          }}
        />
      ))}
      <span className="absolute left-1/2 top-1/2 h-0.5 w-[62%] origin-left -rotate-[38deg] rounded-full bg-gradient-to-r from-white to-mint" />
      <span className="absolute right-[10%] top-[10%] size-3.5 rounded-full bg-mint shadow-[0_0_0_6px_rgba(141,227,204,0.25)]" />
    </div>
  );
}

export function SocialVisual({ className = '' }: { className?: string }) {
  const cards = [
    { r: '-rotate-[9deg]', x: '0%', bg: 'from-lilac to-brand' },
    { r: 'rotate-[4deg]', x: '18%', bg: 'from-sky to-mint' },
    { r: 'rotate-[14deg]', x: '36%', bg: 'from-white to-brand-soft' },
  ];
  return (
    <div aria-hidden="true" className={`relative h-44 w-full ${className}`}>
      {cards.map((c, i) => (
        <div key={i} className={`absolute top-0 h-40 w-28 ${c.r} rounded-2xl bg-gradient-to-br ${c.bg} p-3 shadow-lg`} style={{ left: c.x }}>
          <div className="size-5 rounded-full bg-white/70" />
          <div className="mt-3 h-1.5 w-4/5 rounded-full bg-navy-900/25" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-navy-900/20" />
          <div className="mt-6 h-12 rounded-lg bg-white/35" />
        </div>
      ))}
    </div>
  );
}

export function SeoVisual({ className = '' }: { className?: string }) {
  const bars = [28, 40, 36, 58, 72, 94];
  return (
    <div aria-hidden="true" className={`relative flex h-40 items-end gap-2.5 ${className}`}>
      {bars.map((h, i) => (
        <span key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-brand to-mint" style={{ height: `${h}%`, opacity: 0.55 + i * 0.09 }} />
      ))}
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <polyline points="8,32 24,26 40,28 56,18 72,12 90,3" fill="none" stroke="#14182E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export function WebVisual({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-navy-900/10 bg-paper px-3.5 py-2.5">
        <i className="size-2 rounded-full bg-lilac" />
        <i className="size-2 rounded-full bg-sky" />
        <i className="size-2 rounded-full bg-mint" />
        <span className="ml-3 h-2 w-24 rounded-full bg-navy-900/10" />
      </div>
      <div className="space-y-2.5 p-4">
        <div className="h-16 rounded-lg bg-gradient-to-br from-brand via-lilac to-sky" />
        <div className="h-2 w-3/4 rounded-full bg-navy-900/15" />
        <div className="h-2 w-1/2 rounded-full bg-navy-900/10" />
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="h-9 rounded-md bg-brand-soft" />
          <div className="h-9 rounded-md bg-mint-soft" />
          <div className="h-9 rounded-md bg-paper-2" />
        </div>
      </div>
    </div>
  );
}

export const serviceVisuals = {
  'digital-advertising': AdsVisual,
  'social-media-management': SocialVisual,
  'seo-optimization': SeoVisual,
  'website-development': WebVisual,
} as const;
