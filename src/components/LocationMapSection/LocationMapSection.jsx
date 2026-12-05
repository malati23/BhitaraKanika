import { MapPin, Navigation, Compass } from 'lucide-react';
import { SITE_INFO } from '../../data/homestayData';
import { BTN_GOLD, CONTAINER_CLASS, SECTION_CLASS } from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';

const MAP_QUERY =
  'Bhitarkanika Mangroves Home Stay, Bankual, Dangamal, Rajnagar, Kendrapara, Odisha 754248';
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  MAP_QUERY
)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAP_QUERY
)}`;

export default function LocationMapSection() {
  return (
    <section className={`${SECTION_CLASS} bg-cream-100`} id="location-map">
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          eyebrow="Location &amp; Directions"
          title="Find Us in Dangamal, Bhitarkanika"
          subtitle="Conveniently situated at Bankual, Dangamal—just minutes from Bhitarkanika National Park gates and Dangamal Safari Boat Jetty."
        />

        <div className="rounded-[22px] overflow-hidden bg-white border border-cream-300 shadow-[var(--shadow-card-lg)]">
          <div className="w-full h-[320px] sm:h-[420px] lg:h-[460px] bg-forest-100">
            <iframe
              title="Bhitarkanika Mangroves Home Stay Google Map"
              src={MAP_EMBED_URL}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="p-5 sm:p-7 bg-forest-950 text-cream-50 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-start gap-2.5 text-[0.95rem] sm:text-[1rem] font-medium text-cream-50">
                <MapPin size={19} className="text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex flex-wrap gap-2.5 pl-0 sm:pl-7 text-[0.8rem] text-gold-200">
                <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-cream-50/8 border border-gold-400/25">
                  <Compass size={13} className="text-gold-400" aria-hidden="true" />
                  5 min to Dangamal Safari Jetty
                </span>
                <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-cream-50/8 border border-gold-400/25">
                  10 min walk to Crocodile Farm &amp; Museum
                </span>
              </div>
            </div>

            <a
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className={`${BTN_GOLD} w-full lg:w-auto shrink-0`}
            >
              <Navigation size={16} aria-hidden="true" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
