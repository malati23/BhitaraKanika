import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROOMS_DATA } from '../../data/homestayData';
import { BTN_OUTLINE_FOREST, CONTAINER_CLASS, SECTION_CLASS } from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';
import RoomCard from '../RoomCard/RoomCard';

export default function RoomsSection({ onSelectRoom, showViewAllLink = true }) {
  return (
    <section className={`${SECTION_CLASS} bg-cream-100`} id="rooms">
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          eyebrow="Accommodations"
          title="Thoughtfully Crafted Stays Amidst the Mangroves"
          subtitle="Choose from 1 spacious VIP Suite, 3 modern AC Rooms (₹2499/night), or 5 cozy Non-AC Rooms (₹2099/night)—crafted for restful stays near Dangamala Jetty."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {ROOMS_DATA.map((room) => (
            <RoomCard key={room.id} room={room} onSelectRoom={onSelectRoom} />
          ))}
        </div>

        {showViewAllLink && (
          <div className="mt-[46px] py-6 px-[30px] rounded-[14px] bg-white border border-cream-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <p className="text-ink-700 font-medium">
              Seasonal packages, group bookings &amp; 1-night safari stays available. Applicable taxes (GST) and 50% advance reservation policy apply.
            </p>
            <Link to="/rooms" className={`${BTN_OUTLINE_FOREST} shrink-0`}>
              Compare All Rooms &amp; Tariffs
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
