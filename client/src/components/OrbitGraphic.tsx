import { motion, useReducedMotion } from 'framer-motion';
import { Code, Megaphone, Search, Share2 } from 'lucide-react';

const chips = [
  { label: 'Advertising', Icon: Megaphone, pos: 'left-[2%] top-[22%]', delay: '0s' },
  { label: 'Social', Icon: Share2, pos: 'right-[0%] top-[46%]', delay: '1.2s' },
  { label: 'SEO', Icon: Search, pos: 'left-[8%] bottom-[14%]', delay: '2.4s' },
  { label: 'Websites', Icon: Code, pos: 'right-[8%] bottom-[2%]', delay: '3.4s' },
];

/** Hero composition: an orbit ring and rising arrow echoing the logo mark, built from SVG. */
export function OrbitGraphic() {
  const reduce = useReducedMotion();
  const draw = (delay: number, duration = 1.8) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, delay, ease: [0.22, 0.7, 0.3, 1] as const },
        };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <svg viewBox="0 0 520 520" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="og" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#C48CF7" />
            <stop offset="0.55" stopColor="#6BBDE0" />
            <stop offset="1" stopColor="#8DE3CC" />
          </linearGradient>
        </defs>

        {[90, 160, 232].map((r, i) => (
          <circle key={r} cx="260" cy="260" r={r} fill="none" stroke="#fff" strokeOpacity={0.09 - i * 0.015} strokeDasharray={i === 2 ? '3 9' : undefined} />
        ))}

        {/* G-shaped arc */}
        <motion.path
          d="M340 196 A92 92 0 1 0 352 292 H272"
          fill="none"
          stroke="url(#og)"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.2, 1.6)}
        />
        {/* Orbit */}
        <motion.ellipse
          cx="260"
          cy="282"
          rx="222"
          ry="86"
          transform="rotate(-22 260 282)"
          fill="none"
          stroke="url(#og)"
          strokeWidth="10"
          strokeLinecap="round"
          {...draw(0.6, 2.2)}
        />
        {/* Growth arrow */}
        <motion.path d="M120 360 C 200 340, 260 270, 330 200 S 420 120, 438 96" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" {...draw(1.2, 1.4)} />
        <motion.path
          d="M398 92 L440 92 L440 134"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{ delay: 2.3, duration: 0.4 }}
        />
        {[
          [120, 360],
          [260, 285],
          [330, 200],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="6"
            fill="#8DE3CC"
            initial={reduce ? undefined : { scale: 0 }}
            animate={reduce ? undefined : { scale: 1 }}
            transition={{ delay: 1.4 + i * 0.35, type: 'spring', stiffness: 300 }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          />
        ))}
      </svg>

      {chips.map(({ label, Icon, pos, delay }) => (
        <motion.span
          key={label}
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className={`absolute ${pos}`}
        >
          <span
            className="flex items-center gap-2 rounded-full border border-white/15 bg-navy-800/80 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-sm motion-safe:animate-float"
            style={{ animationDelay: delay }}
          >
            <Icon className="size-4 text-mint" />
            {label}
          </span>
        </motion.span>
      ))}
    </div>
  );
}
