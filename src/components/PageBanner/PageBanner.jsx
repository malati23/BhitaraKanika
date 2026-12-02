import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CONTAINER_CLASS } from '../../utils/uiClasses';

export default function PageBanner({ title, subtitle, breadcrumb, backgroundImage }) {
  return (
    <section
      className="relative min-h-[250px] sm:min-h-[350px] pt-[104px] pb-9 sm:pt-[138px] sm:pb-[68px] bg-cover bg-center flex items-end overflow-hidden"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,31,23,0.72)_0%,rgba(12,31,23,0.62)_55%,rgba(12,31,23,0.88)_100%)]"
        aria-hidden="true"
      />
      <div className={`${CONTAINER_CLASS} relative z-1`}>
        <div className="max-w-[760px] animate-[fadeUp_0.65s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">
          <nav
            className="inline-flex items-center gap-2 text-[0.74rem] sm:text-[0.82rem] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-gold-400 mb-3"
            aria-label="Breadcrumb"
          >
            <Link
              to="/"
              className="text-cream-50/82 transition-colors duration-[220ms] hover:text-gold-400"
            >
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{breadcrumb || title}</span>
          </nav>
          <h1 className="text-[clamp(1.75rem,4.5vw,3.5rem)] leading-[1.12] text-cream-50 mb-2.5 sm:mb-3">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[0.95rem] sm:text-[1.08rem] text-cream-50/85 max-w-[600px]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
