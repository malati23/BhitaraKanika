import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead/SeoHead';
import {
  BedDouble,
  Users,
  Maximize2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import PageBanner from '../components/PageBanner/PageBanner';
import RoomsSection from '../components/RoomsSection/RoomsSection';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import BookingSection from '../components/BookingSection/BookingSection';
import { ROOMS_ABOUT_DATA, ROOMS_DATA, SITE_INFO } from '../data/homestayData';
import {
  BTN_FOREST,
  BTN_GOLD,
  BTN_OUTLINE_FOREST,
  CONTAINER_CLASS,
  SECTION_CLASS,
} from '../utils/uiClasses';

export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState('AC Room');

  const handleReserveRoom = (roomName) => {
    setSelectedRoom(roomName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead
        title="Rooms & Suites | Bhitarkanika Mangroves Home Stay"
        description="Explore our 9 forest-side accommodations in Dangamala: 1 VIP Suite, 3 AC Rooms (₹2499/night), and 5 Non-AC Rooms (₹2099/night) with attached baths and garden access."
        canonicalPath="/rooms"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Rooms', path: '/rooms' },
        ]}
      />
      <PageBanner
        title="Rooms &amp; Suites"
        subtitle="Comfortable VIP Suites, AC Rooms (₹2499/night), and breezy Non-AC Rooms (₹2099/night) framed by coastal greenery."
        breadcrumb="Rooms"
        backgroundImage={ROOMS_DATA[0].image}
      />

      {/* About Our Rooms Intro */}
      <section className={SECTION_CLASS}>
        <div
          className={`${CONTAINER_CLASS} grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-center gap-9 sm:gap-12 lg:gap-16`}
        >
          <div className="group relative rounded-[22px] overflow-hidden border border-gold-500/25 shadow-[var(--shadow-card-lg)]">
            <img
              src={ROOMS_ABOUT_DATA.image}
              alt={ROOMS_ABOUT_DATA.imageAlt}
              className="w-full aspect-[16/11] object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              loading="lazy"
            />
            <span className="absolute bottom-4 left-4 py-1.5 px-3.5 rounded-full bg-forest-950/85 border border-gold-400/45 text-gold-400 text-[0.76rem] font-semibold uppercase tracking-[0.08em] backdrop-blur-[6px]">
              Bankual, Dangamala • Ground-Floor Garden Wing
            </span>
          </div>

          <div className="[&>header]:mb-5">
            <SectionHeader
              eyebrow={ROOMS_ABOUT_DATA.eyebrow}
              title={ROOMS_ABOUT_DATA.title}
              align="left"
            />
            <p className="text-ink-700 text-[0.98rem] leading-[1.75] mb-6">
              {ROOMS_ABOUT_DATA.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
              {ROOMS_ABOUT_DATA.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-[14px] bg-cream-100 border border-cream-300"
                >
                  <span className="block text-[0.74rem] font-bold uppercase tracking-[0.1em] text-gold-600 mb-1">
                    {item.label}
                  </span>
                  <strong className="text-[0.95rem] text-forest-900">{item.value}</strong>
                </div>
              ))}
            </div>

            <a href="#about-each-room" className={BTN_FOREST}>
              Explore Room Details
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <RoomsSection onSelectRoom={setSelectedRoom} showViewAllLink={false} />

      {/* Detailed About Each Room Section */}
      <section className={SECTION_CLASS} id="about-each-room">
        <div className={CONTAINER_CLASS}>
          <SectionHeader
            eyebrow="Room-by-Room Guide"
            title="Inside Each Stay Category"
            subtitle="Explore full room specifications, in-room amenities, and sleeping arrangements to choose the best fit for your Bhitarkanika trip."
          />

          <div className="flex flex-col gap-8">
            {ROOMS_DATA.map((room, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={room.id}
                  className="grid grid-cols-1 lg:grid-cols-2 rounded-[22px] overflow-hidden bg-white border border-cream-300 shadow-[var(--shadow-card-md)]"
                >
                  <div
                    className={`relative min-h-[260px] sm:min-h-[340px] overflow-hidden ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 py-1.5 px-3.5 rounded-full bg-forest-950/85 border border-gold-400/45 text-gold-400 text-[0.75rem] font-semibold uppercase tracking-[0.08em]">
                      {room.badge}
                    </span>
                  </div>

                  <div className="p-6 sm:p-9 flex flex-col justify-center">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-4 border-b border-cream-200">
                      <h3 className="text-[1.85rem] text-forest-900">{room.name}</h3>
                      <div className="text-left sm:text-right">
                        <span className="font-display text-[1.75rem] font-bold text-gold-600">
                          {room.price}
                        </span>{' '}
                        <span className="text-[0.82rem] text-ink-500">{room.unit}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-[0.86rem] font-medium text-forest-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 size={15} aria-hidden="true" />
                        {room.size}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={15} aria-hidden="true" />
                        {room.capacity}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble size={15} aria-hidden="true" />
                        {room.bedType}
                      </span>
                    </div>

                    <p className="text-ink-700 text-[0.95rem] leading-[1.7] mb-5">
                      {room.fullDescription}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-[0.86rem] text-ink-700"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-gold-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleReserveRoom(room.name)}
                        className={`${BTN_GOLD} w-full sm:w-auto`}
                      >
                        Book {room.name}
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                      <Link
                        to={`/rooms/${room.id}`}
                        className={`${BTN_OUTLINE_FOREST} w-full sm:w-auto`}
                      >
                        View Full Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table & House Guidelines */}
      <section className={`${SECTION_CLASS} bg-cream-100`}>
        <div className={CONTAINER_CLASS}>
          <SectionHeader
            eyebrow="At a Glance"
            title="Room Comparison &amp; Tariff Overview"
            subtitle="Transparent accommodation categories tailored for couples, families, and wildlife enthusiasts."
          />

          <div className="bg-white rounded-[22px] border border-cream-300 shadow-[var(--shadow-card-sm)] overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className="py-4 px-[22px] bg-forest-900 text-gold-400 font-display text-[1.18rem] font-semibold">
                      Category
                    </th>
                    <th className="py-4 px-[22px] bg-forest-900 text-gold-400 font-display text-[1.18rem] font-semibold">
                      Inventory
                    </th>
                    <th className="py-4 px-[22px] bg-forest-900 text-gold-400 font-display text-[1.18rem] font-semibold">
                      Tariff
                    </th>
                    <th className="py-4 px-[22px] bg-forest-900 text-gold-400 font-display text-[1.18rem] font-semibold">
                      Room Size
                    </th>
                    <th className="py-4 px-[22px] bg-forest-900 text-gold-400 font-display text-[1.18rem] font-semibold">
                      Bed &amp; Occupancy
                    </th>
                    <th className="py-4 px-[22px] bg-forest-900 text-gold-400 font-display text-[1.18rem] font-semibold">
                      Cooling
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ROOMS_DATA.map((room, idx) => {
                    const isLast = idx === ROOMS_DATA.length - 1;
                    const cellClass = `py-4 px-[22px] text-[0.93rem] ${
                      isLast ? '' : 'border-b border-cream-200'
                    }`;
                    return (
                      <tr key={room.id}>
                        <td className={cellClass}>
                          <strong>{room.name}</strong>
                        </td>
                        <td className={cellClass}>{room.units}</td>
                        <td className={cellClass}>
                          {room.price} <small>{room.unit}</small>
                        </td>
                        <td className={cellClass}>{room.size}</td>
                        <td className={cellClass}>
                          {room.bedType} • {room.capacity}
                        </td>
                        <td className={cellClass}>
                          {room.id === 'non-ac-room'
                            ? 'Natural Ventilation + Ceiling Fan'
                            : 'Split Air Conditioning'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-[16px] bg-white border border-cream-300 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0">
                <Clock size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[1.35rem] text-forest-900 mb-1">Check-In &amp; Check-Out</h3>
                <p className="text-[0.92rem] text-ink-700">
                  Standard Check-In is <strong>{SITE_INFO.checkIn}</strong> and Check-Out is{' '}
                  <strong>{SITE_INFO.checkOut}</strong>. Early arrivals or safari luggage storage can
                  be coordinated at the 24-hour front desk.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-[16px] bg-white border border-cream-300 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0">
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[1.35rem] text-forest-900 mb-1">Reservation &amp; ID Policy</h3>
                <p className="text-[0.92rem] text-ink-700">
                  {SITE_INFO.bookingPolicy} Valid government photo ID is required at check-in for all
                  guests (also needed for Bhitarkanika sanctuary entry permits).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingSection selectedRoom={selectedRoom} />
    </>
  );
}
