import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { EXPLORE_EXPERIENCES } from '../../data/homestayData';
import { BTN_GOLD, CONTAINER_CLASS, SECTION_CLASS } from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';

export default function ExploreSection({ showAllAttractionsLink = true }) {
  return (
    <section
      className={`${SECTION_CLASS} text-cream-50 bg-[radial-gradient(circle_at_12%_18%,rgba(217,180,90,0.08),transparent_42%),linear-gradient(180deg,var(--color-forest-950)_0%,var(--color-forest-900)_100%)]`}
      id="explore"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          eyebrow="Explore Bhitarkanika"
          title="Into the Living Heart of the Mangroves"
          subtitle="From tranquil dawn creek safaris to basking estuarine crocodiles and vibrant winter heronries, every excursion starts just minutes from our doorstep."
          theme="dark"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {EXPLORE_EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-[22px] overflow-hidden bg-cream-50/4 border border-gold-400/22 backdrop-blur-[8px] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold-400/56 hover:shadow-[0_22px_44px_rgba(0,0,0,0.28)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  loading="lazy"
                />
                <span className="absolute bottom-3.5 left-4 py-[5px] px-3 rounded-full bg-forest-950/84 border border-gold-400/45 text-gold-400 text-[0.74rem] font-semibold tracking-[0.08em] uppercase">
                  {item.tag}
                </span>
              </div>

              <div className="p-[26px] flex flex-col flex-1">
                <h3 className="text-[1.7rem] text-cream-50 mb-1.5">{item.title}</h3>
                <p className="text-[0.9rem] text-gold-400 font-medium mb-3.5">
                  {item.subtitle}
                </p>
                <p className="text-[0.92rem] text-cream-50/78 mb-5">{item.description}</p>

                <ul className="flex flex-col gap-2 mb-[22px]">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-[9px] text-[0.86rem] text-cream-50/90"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-gold-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-cream-50/12">
                  <span className="inline-flex items-center gap-[7px] text-[0.82rem] text-gold-200">
                    <Clock size={14} aria-hidden="true" />
                    {item.bestTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {showAllAttractionsLink && (
          <div className="mt-12 text-center">
            <Link to="/attractions" className={BTN_GOLD}>
              Discover All Attractions &amp; Safari Routes
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
