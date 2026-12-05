import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, MapPin } from 'lucide-react';
import { HERO_DATA } from '../../data/homestayData';
import { BTN_GOLD, BTN_OUTLINE_LIGHT, CONTAINER_CLASS } from '../../utils/uiClasses';

export default function Hero() {
  return (
    <section
      className="relative min-h-screen min-h-[100svh] flex items-end pt-[112px] pb-[38px] sm:pt-[130px] sm:pb-14 overflow-hidden bg-forest-950"
      id="home"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.03] animate-[heroZoom_18s_ease-out_infinite_alternate] motion-reduce:animate-none"
        style={{ backgroundImage: `url(${HERO_DATA.image})` }}
        role="img"
        aria-label={HERO_DATA.imageAlt}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,31,23,0.56)_0%,rgba(12,31,23,0.36)_42%,rgba(12,31,23,0.88)_100%),linear-gradient(90deg,rgba(12,31,23,0.72)_0%,rgba(12,31,23,0.12)_70%)]"
        aria-hidden="true"
      />

      <div className={`${CONTAINER_CLASS} relative z-2 flex flex-col gap-7 sm:gap-[54px]`}>
        <div className="max-w-[740px] animate-[fadeUp_0.75s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">
          <span className="inline-flex items-center gap-2 py-1.5 px-3.5 sm:py-[7px] sm:px-4 rounded-full bg-forest-900/65 border border-gold-400/42 backdrop-blur-[8px] text-gold-400 text-[0.68rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.14em] mb-4 sm:mb-[22px]">
            <MapPin size={14} className="shrink-0" aria-hidden="true" />
            <span>{HERO_DATA.eyebrow}</span>
          </span>
          <h1 className="text-[clamp(2.15rem,6.2vw,4.9rem)] font-bold leading-[1.06] text-cream-50 mb-4 sm:mb-[18px] [text-shadow:0_8px_30px_rgba(0,0,0,0.35)]">
            {HERO_DATA.heading}
          </h1>
          <p className="text-[clamp(1rem,2vw,1.35rem)] text-cream-50/90 max-w-[580px] mb-7 sm:mb-[34px] font-normal">
            {HERO_DATA.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
            <a href="#rooms" className={`${BTN_GOLD} w-full sm:w-auto`}>
              Explore Rooms
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#booking" className={`${BTN_OUTLINE_LIGHT} w-full sm:w-auto`}>
              <CalendarCheck size={17} aria-hidden="true" />
              Book Your Stay
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] items-center gap-[18px] lg:gap-6 py-[18px] px-5 sm:py-[22px] sm:px-7 rounded-[22px] bg-forest-950/70 border border-gold-400/24 backdrop-blur-[14px] animate-[fadeUp_0.75s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">
          {HERO_DATA.highlights.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col pb-3 border-b border-cream-50/12 sm:pb-0 sm:border-b-0 sm:pr-[18px] sm:border-r sm:border-cream-50/14 ${
                idx === 1 ? 'sm:border-r-0 lg:border-r lg:border-cream-50/14' : ''
              }`}
            >
              <span className="font-body lining-nums tabular-nums text-[1.45rem] sm:text-[1.65rem] font-bold tracking-[-0.01em] text-gold-400 leading-[1.15]">
                {stat.value}
              </span>
              <span className="text-[0.84rem] text-cream-50/78 mt-0.5">{stat.label}</span>
            </div>
          ))}
          <Link
            to="/attractions"
            className="inline-flex items-center justify-center lg:justify-start gap-2 text-[0.9rem] font-semibold text-cream-50 py-2.5 px-4 rounded-full bg-gold-400/14 border border-gold-400/32 transition-colors duration-[220ms] whitespace-nowrap hover:bg-gold-500 hover:text-forest-950"
          >
            Explore Sanctuary Trails
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
