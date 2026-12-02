export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) {
  const isLeft = align === 'left';
  const isDark = theme === 'dark';

  return (
    <header
      className={`max-w-[700px] ${
        isLeft
          ? 'text-left mb-9'
          : 'mx-auto text-center mb-[38px] md:mb-[52px]'
      }`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-3 text-[0.78rem] font-bold uppercase tracking-[0.18em] mb-3 ${
            isDark ? 'text-gold-400' : 'text-gold-600'
          }`}
        >
          {!isLeft && (
            <span
              className={`w-7 h-[1.5px] inline-block ${
                isDark ? 'bg-gold-400' : 'bg-gold-500'
              }`}
              aria-hidden="true"
            />
          )}
          {eyebrow}
          <span
            className={`w-7 h-[1.5px] inline-block ${
              isDark ? 'bg-gold-400' : 'bg-gold-500'
            }`}
            aria-hidden="true"
          />
        </span>
      )}
      <h2
        className={`text-[clamp(1.7rem,4vw,3.1rem)] leading-[1.14] mb-3.5 sm:mb-4 ${
          isDark ? 'text-cream-50' : 'text-forest-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-[0.95rem] sm:text-[1.03rem] leading-[1.68] ${
            isDark ? 'text-cream-50/78' : 'text-ink-500'
          }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
