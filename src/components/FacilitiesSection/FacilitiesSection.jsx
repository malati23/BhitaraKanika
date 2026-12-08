import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Compass,
  Car,
  Trees,
  Wifi,
  MapPin,
  Stethoscope,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { FACILITIES_DATA, FACILITY_SPOTLIGHTS } from '../../data/homestayData';
import { BTN_OUTLINE_FOREST, CONTAINER_CLASS, SECTION_CLASS } from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';

const ICON_MAP = {
  UtensilsCrossed,
  Compass,
  Car,
  Trees,
  Wifi,
  MapPin,
  Stethoscope,
  Flame,
};

export default function FacilitiesSection({ showMoreLink = true }) {
  return (
    <section className={SECTION_CLASS} id="facilities">
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          eyebrow="Guest Comforts"
          title="Homestay Facilities &amp; Eco-Hospitality"
          subtitle="Every practical detail is thoughtfully arranged so you can unwind amidst nature without sacrificing modern convenience."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
          {FACILITIES_DATA.map((facility) => {
            const IconComponent = ICON_MAP[facility.iconName] || Trees;
            return (
              <article
                key={facility.id}
                className="group py-7 px-6 rounded-[14px] bg-white border border-cream-300 shadow-[var(--shadow-card-sm)] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[5px] hover:shadow-[var(--shadow-card-md)] hover:border-gold-500/55"
              >
                <div
                  className="w-[54px] h-[54px] rounded-[14px] bg-[linear-gradient(135deg,var(--color-forest-900),var(--color-forest-700))] text-gold-400 flex items-center justify-center mb-[18px] shadow-[0_8px_18px_rgba(19,45,33,0.16)] transition-transform duration-[220ms] group-hover:scale-[1.06]"
                  aria-hidden="true"
                >
                  <IconComponent size={24} strokeWidth={1.75} />
                </div>
                <h3 className="text-[1.32rem] text-forest-900 mb-2">{facility.title}</h3>
                <p className="text-[0.9rem] text-ink-500 leading-[1.6]">{facility.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {FACILITY_SPOTLIGHTS.map((spot) => (
            <article
              key={spot.id}
              className="group rounded-[18px] overflow-hidden bg-cream-100 border border-cream-300 shadow-[var(--shadow-card-sm)] transition-all duration-[380ms] hover:-translate-y-1 hover:shadow-[var(--shadow-card-md)] hover:border-gold-500/55"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={spot.image}
                  alt={`${spot.title} at Bhitarkanika Mangroves Home Stay in Dangamala`}
                  className="w-full h-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-3.5 left-3.5 py-1 px-3 rounded-full bg-forest-950/82 border border-gold-400/45 text-gold-400 text-[0.72rem] font-semibold uppercase tracking-[0.08em] backdrop-blur-[6px]">
                  {spot.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-[1.35rem] text-forest-900 mb-1.5">{spot.title}</h3>
                <p className="text-[0.88rem] text-ink-700 leading-[1.6]">{spot.description}</p>
              </div>
            </article>
          ))}
        </div>

        {showMoreLink && (
          <div className="mt-11 text-center">
            <Link to="/facilities" className={BTN_OUTLINE_FOREST}>
              View Complete Amenities &amp; Guest Guide
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
