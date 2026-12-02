export const CONTAINER_CLASS = 'w-full max-w-[1220px] mx-auto px-[18px] sm:px-6';

export const SECTION_CLASS = 'relative py-[58px] md:py-[72px] lg:py-24';

const BTN_BASE =
  'inline-flex items-center justify-center gap-2.5 px-[22px] py-3 sm:px-7 sm:py-3.5 rounded-full font-semibold text-[0.9rem] sm:text-[0.95rem] tracking-[0.02em] border-[1.5px] border-transparent cursor-pointer transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-[3px] focus-visible:outline-gold-400 focus-visible:outline-offset-[3px] motion-reduce:hover:translate-y-0';

export const BTN_GOLD = `${BTN_BASE} bg-[linear-gradient(135deg,var(--color-gold-500),var(--color-gold-400))] text-forest-950 shadow-[var(--shadow-gold)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold-hover)]`;

export const BTN_FOREST = `${BTN_BASE} bg-forest-800 text-cream-50 shadow-[var(--shadow-card-sm)] hover:bg-forest-700 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-md)]`;

export const BTN_OUTLINE_LIGHT = `${BTN_BASE} bg-cream-50/10 border-cream-50/65 text-cream-50 backdrop-blur-[8px] hover:bg-cream-50 hover:text-forest-900 hover:border-cream-50 hover:-translate-y-0.5`;

export const BTN_OUTLINE_FOREST = `${BTN_BASE} bg-transparent border-forest-700 text-forest-800 hover:bg-forest-800 hover:text-cream-50 hover:-translate-y-0.5`;
