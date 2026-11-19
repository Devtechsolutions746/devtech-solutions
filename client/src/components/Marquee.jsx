export default function Marquee({ items, speed = 32, className = '' }) {
  const loop = [...items, ...items];

  return (
    <div className={`mask-fade-x overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 font-display text-lg font-bold tracking-tight text-ink-300 transition-colors hover:text-brand-500 dark:text-ink-700 dark:hover:text-brand-400"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
