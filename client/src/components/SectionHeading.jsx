import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
  children,
}) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal direction="none">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
            {eyebrow}
          </span>
        </Reveal>
      )}

      <Reveal delay={0.05}>
        <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-[2.75rem]">
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.1}>
          <p className="text-[15px] leading-relaxed text-ink-500 dark:text-ink-400 md:text-base">
            {description}
          </p>
        </Reveal>
      )}

      {children}
    </div>
  );
}
