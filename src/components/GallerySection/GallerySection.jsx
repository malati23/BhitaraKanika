import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Expand, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { GALLERY_DATA } from '../../data/homestayData';
import { BTN_FOREST, CONTAINER_CLASS, SECTION_CLASS } from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';

const CATEGORIES = [
  'All',
  'Homestay',
  'Rooms',
  'Garden',
  'Dining',
  'Evenings',
  'Nature & Wildlife',
];

export default function GallerySection({ showAllLink = true, previewLimit = null }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categoryItems =
    activeCategory === 'All'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const filteredItems =
    previewLimit && activeCategory === 'All'
      ? categoryItems.slice(0, previewLimit)
      : categoryItems;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className={`${SECTION_CLASS} bg-cream-100`} id="gallery">
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          eyebrow="Visual Journey"
          title="Moments Across the Creeks &amp; Courtyard"
          subtitle="Explore golden mornings on the river, lush mangrove canopies, coastal wildlife, and the calm ambiance of our Dangamala homestay."
        />

        <div
          className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-7 sm:mb-9"
          role="tablist"
          aria-label="Gallery Categories"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`py-2 px-3.5 sm:py-[9px] sm:px-5 rounded-full border text-[0.8rem] sm:text-[0.88rem] font-semibold cursor-pointer transition-all duration-[220ms] ${
                activeCategory === category
                  ? 'bg-forest-900 border-forest-900 text-gold-400'
                  : 'border-cream-300 bg-white text-ink-700 hover:border-forest-700 hover:text-forest-900'
              }`}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] lg:auto-rows-[240px] gap-[18px]">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`group relative border-0 p-0 rounded-[14px] overflow-hidden cursor-pointer text-left bg-forest-950 shadow-[var(--shadow-card-sm)] ${
                activeCategory === 'All' && item.span === 'wide' ? 'sm:col-span-2' : ''
              }`}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                loading="lazy"
              />
              <div className="absolute inset-0 p-[18px] flex flex-col justify-between bg-[linear-gradient(180deg,rgba(12,31,23,0.1)_0%,rgba(12,31,23,0.2)_50%,rgba(12,31,23,0.85)_100%)] transition-all duration-[220ms]">
                <span className="self-start py-1 px-[11px] rounded-full bg-forest-950/72 border border-gold-400/40 text-gold-400 text-[0.72rem] font-semibold tracking-[0.08em] uppercase">
                  {item.category}
                </span>
                <div className="flex items-end justify-between gap-3">
                  <h3 className="text-[1.25rem] text-cream-50 leading-[1.2]">{item.title}</h3>
                  <span
                    className="w-[34px] h-[34px] rounded-full bg-cream-50/16 text-cream-50 flex items-center justify-center shrink-0 transition-colors duration-[220ms] group-hover:bg-gold-500 group-hover:text-forest-950"
                    aria-hidden="true"
                  >
                    <Expand size={16} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {showAllLink && (
          <div className="mt-11 text-center">
            <Link to="/gallery" className={BTN_FOREST}>
              Open Full Photo Gallery ({GALLERY_DATA.length} Photos)
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-[2000] bg-[#08140f]/92 backdrop-blur-[8px] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-[960px] w-full rounded-[16px] sm:rounded-[22px] overflow-hidden bg-forest-950 border border-gold-400/35 shadow-[0_28px_64px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full border border-cream-50/28 bg-forest-950/80 text-cream-50 flex items-center justify-center cursor-pointer transition-colors duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:border-gold-500"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="w-full max-h-[62vh] sm:max-h-[72vh] object-cover"
            />
            <div className="py-3.5 px-4 sm:py-[18px] sm:px-6 flex items-center gap-2.5 sm:gap-4 flex-wrap">
              <span className="py-1 px-3 rounded-full bg-gold-400/18 text-gold-400 text-[0.72rem] sm:text-[0.76rem] font-semibold uppercase tracking-[0.08em]">
                {activePhoto.category}
              </span>
              <h4 className="text-cream-50 text-[1.15rem] sm:text-[1.45rem]">{activePhoto.title}</h4>
            </div>
            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute top-[42%] sm:top-1/2 -translate-y-1/2 left-2.5 sm:left-4 w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full border border-cream-50/28 bg-forest-950/80 text-cream-50 flex items-center justify-center cursor-pointer transition-colors duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:border-gold-500"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
                  }
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="absolute top-[42%] sm:top-1/2 -translate-y-1/2 right-2.5 sm:right-4 w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full border border-cream-50/28 bg-forest-950/80 text-cream-50 flex items-center justify-center cursor-pointer transition-colors duration-[220ms] hover:bg-gold-500 hover:text-forest-950 hover:border-gold-500"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                  aria-label="Next photo"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
