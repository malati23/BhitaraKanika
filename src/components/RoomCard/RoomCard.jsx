import { Users, BedDouble, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BTN_FOREST } from '../../utils/uiClasses';

export default function RoomCard({ room, onSelectRoom }) {
  const navigate = useNavigate();

  const handleBookClick = () => {
    if (onSelectRoom) {
      onSelectRoom(room.name);
      const bookingEl = document.getElementById('booking');
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/?room=${encodeURIComponent(room.name)}#booking`);
  };

  return (
    <article className="group flex flex-col bg-white rounded-[22px] overflow-hidden border border-cream-300 shadow-[var(--shadow-card-sm)] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[7px] hover:shadow-[var(--shadow-card-lg)] hover:border-gold-500/55">
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={room.image}
          alt={room.imageAlt}
          className="w-full h-full object-cover object-top transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 py-1.5 px-3.5 rounded-full bg-forest-950/82 border border-gold-400/48 text-gold-400 text-[0.75rem] font-semibold tracking-[0.08em] uppercase backdrop-blur-[6px]">
          {room.badge}
        </span>
      </div>

      <div className="p-5 sm:p-[26px] flex flex-col flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2 pb-4 mb-4 border-b border-cream-200">
          <h3 className="text-[1.5rem] sm:text-[1.65rem] text-forest-900">{room.name}</h3>
          <div className="text-left min-[360px]:text-right shrink-0">
            <span className="block font-display text-[1.55rem] font-bold text-gold-600 leading-[1.05]">
              {room.price}
            </span>
            <span className="text-[0.76rem] text-ink-500 lowercase">{room.unit}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-3.5 text-[0.85rem] text-forest-700 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <Users size={15} aria-hidden="true" />
            {room.capacity}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble size={15} aria-hidden="true" />
            {room.bedType}
          </span>
        </div>

        <p className="text-[0.93rem] text-ink-700 mb-[18px]">{room.shortDescription}</p>

        <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-y-2 gap-x-2.5 mb-6">
          {room.amenities.slice(0, 4).map((amenity) => (
            <li key={amenity} className="flex items-center gap-[7px] text-[0.83rem] text-ink-700">
              <Check size={14} className="text-gold-600 shrink-0" aria-hidden="true" />
              <span>{amenity}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <button
            type="button"
            onClick={handleBookClick}
            className={`${BTN_FOREST} w-full`}
          >
            Book {room.name}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
