import { Link } from 'react-router-dom';
import { Leaf, ArrowRight } from 'lucide-react';
import { ABOUT_DATA } from '../../data/homestayData';
import { BTN_FOREST, BTN_OUTLINE_FOREST, CONTAINER_CLASS, SECTION_CLASS } from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';

export default function AboutSection({ showMoreLink = true }) {
  return (
    <section className={SECTION_CLASS} id="about">
      <div
        className={`${CONTAINER_CLASS} grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-center gap-9 sm:gap-12 lg:gap-16`}
      >
        <div className="group relative">
          <div className="relative rounded-[22px] overflow-hidden shadow-[var(--shadow-card-lg)] border border-gold-500/25 after:content-[''] after:absolute after:inset-3.5 after:border after:border-cream-50/35 after:rounded-[14px] after:pointer-events-none">
            <img
              src={ABOUT_DATA.image}
              alt={ABOUT_DATA.imageAlt}
              className="w-full aspect-[16/10] lg:aspect-[4/3.25] object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              loading="lazy"
            />
          </div>
          <div className="mt-3.5 sm:mt-0 sm:absolute sm:-bottom-[22px] sm:right-6 flex items-center gap-3.5 py-4 px-[22px] rounded-[14px] bg-forest-900 text-cream-50 shadow-[var(--shadow-card-lg)] border border-gold-400/42">
            <span
              className="w-[42px] h-[42px] rounded-full bg-gold-400/16 text-gold-400 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Leaf size={20} />
            </span>
            <div>
              <strong className="block font-display text-[1.2rem] text-gold-400 leading-[1.1]">
                Eco-Sanctuary Stay
              </strong>
              <span className="text-[0.8rem] text-cream-50/80">Bankual, Dangamala • Odisha</span>
            </div>
          </div>
        </div>

        <div className="[&>header]:mb-6">
          <SectionHeader
            eyebrow={ABOUT_DATA.eyebrow}
            title={ABOUT_DATA.title}
            align="left"
          />

          <div className="flex flex-col gap-3.5 text-ink-700 mb-7">
            {ABOUT_DATA.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-4 rounded-[14px] bg-cream-100 border border-cream-300"
              >
                <h3 className="text-[1.15rem] mb-1.5 text-forest-900">{pillar.title}</h3>
                <p className="text-[0.85rem] text-ink-500 leading-[1.5]">{pillar.detail}</p>
              </div>
            ))}
          </div>

          {showMoreLink && (
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-3.5">
              <Link to="/about" className={`${BTN_FOREST} w-full sm:w-auto`}>
                Read Our Story
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="#booking" className={`${BTN_OUTLINE_FOREST} w-full sm:w-auto`}>
                Plan Your Visit
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
