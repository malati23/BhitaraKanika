import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import SeoHead, { SITE_URL } from '../components/SeoHead/SeoHead';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Users,
  Maximize2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import PageBanner from '../components/PageBanner/PageBanner';
import RoomCard from '../components/RoomCard/RoomCard';
import BookingSection from '../components/BookingSection/BookingSection';
import { ROOMS_DATA, SITE_INFO } from '../data/homestayData';
import {
  BTN_GOLD,
  BTN_OUTLINE_FOREST,
  CONTAINER_CLASS,
  SECTION_CLASS,
} from '../utils/uiClasses';

export default function RoomDetailPage() {
  const { roomId } = useParams();
  const room = ROOMS_DATA.find((item) => item.id === roomId);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [roomId]);

  const roomSchemas = useMemo(() => {
    if (!room) return [];
    const schema = {
      '@type': 'HotelRoom',
      name: `${room.name} — Bhitarkanika Mangroves Home Stay`,
      description: room.fullDescription,
      url: `${SITE_URL}/rooms/${room.id}`,
      occupancy: {
        '@type': 'QuantitativeValue',
        maxValue: room.id === 'vip-suite' ? 3 : 2,
      },
      amenityFeature: room.amenities.map((amenity) => ({
        '@type': 'LocationFeatureSpecification',
        name: amenity,
        value: true,
      })),
    };
    if (room.priceNumeric) {
      schema.offers = {
        '@type': 'Offer',
        price: String(room.priceNumeric),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
      };
    }
    return [schema];
  }, [room]);

  if (!room) {
    return <Navigate to="/rooms" replace />;
  }

  const photos = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image];
  const otherRooms = ROOMS_DATA.filter((item) => item.id !== room.id);

  const scrollToBooking = () => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead
        title={`${room.name} | Bhitarkanika Mangroves Home Stay`}
        description={`${room.name} (${room.units}, ${room.size}, ${room.capacity})${
          room.priceNumeric ? ` at ${room.price} ${room.unit}` : ''
        } at Bhitarkanika Mangroves Home Stay, Bankual, Dangamala. ${room.shortDescription}`}
        canonicalPath={`/rooms/${room.id}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Rooms', path: '/rooms' },
          { name: room.name, path: `/rooms/${room.id}` },
        ]}
        extraSchemas={roomSchemas}
      />
      <PageBanner
        title={room.name}
        subtitle={`${room.badge} • ${room.price} ${room.unit} • ${room.capacity}`}
        breadcrumb={room.name}
        backgroundImage={room.image}
      />

      <section className={SECTION_CLASS}>
        <div className={CONTAINER_CLASS}>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest-800 mb-7 transition-colors duration-[220ms] hover:text-gold-600"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to All Rooms &amp; Tariffs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-9 lg:gap-12 items-start">
            {/* Room Photo Showcase */}
            <div className="flex flex-col gap-3.5">
              <div className="relative rounded-[22px] overflow-hidden border border-cream-300 shadow-[var(--shadow-card-lg)] bg-forest-950 aspect-[16/10]">
                <img
                  src={photos[activePhotoIndex]}
                  alt={room.imageAlt}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-4 left-4 py-1.5 px-3.5 rounded-full bg-forest-950/85 border border-gold-400/45 text-gold-400 text-[0.75rem] font-semibold uppercase tracking-[0.08em] backdrop-blur-[6px]">
                  {room.badge}
                </span>
              </div>

              {photos.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {photos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`View ${room.name} photo ${idx + 1}`}
                      className={`rounded-[12px] overflow-hidden border-2 aspect-[16/10] cursor-pointer transition-all duration-[220ms] ${
                        activePhotoIndex === idx
                          ? 'border-gold-500 shadow-[var(--shadow-card-sm)]'
                          : 'border-cream-300 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo}
                        alt={`${room.name} preview ${idx + 1}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Room Details Panel */}
            <div className="p-6 sm:p-8 rounded-[22px] bg-white border border-cream-300 shadow-[var(--shadow-card-md)]">
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 mb-5 border-b border-cream-200">
                <div>
                  <span className="inline-block text-[0.75rem] font-bold uppercase tracking-[0.14em] text-gold-600 mb-1">
                    {room.units} • Bankual, Dangamala
                  </span>
                  <h2 className="text-[2rem] sm:text-[2.35rem] text-forest-900">{room.name}</h2>
                </div>
                <div className="text-left sm:text-right">
                  <span className="block font-display text-[2rem] font-bold text-gold-600 leading-none">
                    {room.price}
                  </span>
                  <span className="text-[0.8rem] text-ink-500">{room.unit}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-6">
                <div className="p-3 rounded-[12px] bg-cream-100 border border-cream-300">
                  <Maximize2 size={16} className="text-gold-600 mb-1" aria-hidden="true" />
                  <span className="block text-[0.72rem] uppercase text-ink-500">Size</span>
                  <strong className="text-[0.86rem] text-forest-900">{room.size}</strong>
                </div>
                <div className="p-3 rounded-[12px] bg-cream-100 border border-cream-300">
                  <Users size={16} className="text-gold-600 mb-1" aria-hidden="true" />
                  <span className="block text-[0.72rem] uppercase text-ink-500">Capacity</span>
                  <strong className="text-[0.86rem] text-forest-900">{room.capacity}</strong>
                </div>
                <div className="p-3 rounded-[12px] bg-cream-100 border border-cream-300">
                  <BedDouble size={16} className="text-gold-600 mb-1" aria-hidden="true" />
                  <span className="block text-[0.72rem] uppercase text-ink-500">Bed</span>
                  <strong className="text-[0.86rem] text-forest-900">{room.bedType}</strong>
                </div>
              </div>

              <h3 className="text-[1.35rem] text-forest-900 mb-2">About This Room</h3>
              <p className="text-ink-700 text-[0.95rem] leading-[1.72] mb-5">
                {room.fullDescription}
              </p>

              {room.highlights && (
                <div className="mb-6">
                  <h4 className="inline-flex items-center gap-1.5 text-[1.15rem] text-forest-900 mb-3">
                    <Sparkles size={16} className="text-gold-600" aria-hidden="true" />
                    Key Highlights
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {room.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[0.88rem] text-ink-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-gold-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mb-7">
                <h4 className="text-[1.15rem] text-forest-900 mb-3">Included Amenities</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg bg-cream-50 border border-cream-200 text-[0.85rem] text-ink-700"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-gold-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className={`${BTN_GOLD} flex-1`}
                >
                  Reserve {room.name}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <Link to="/rooms" className={BTN_OUTLINE_FOREST}>
                  Compare Rooms
                </Link>
              </div>
            </div>
          </div>

          {/* House Policies Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-[16px] bg-cream-100 border border-cream-300 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0">
                <Clock size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[1.3rem] text-forest-900 mb-1">Check-In &amp; Check-Out</h3>
                <p className="text-[0.9rem] text-ink-700">
                  Check-In: <strong>{SITE_INFO.checkIn}</strong> • Check-Out:{' '}
                  <strong>{SITE_INFO.checkOut}</strong>. Luggage assistance available for early
                  morning boat safaris.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-[16px] bg-cream-100 border border-cream-300 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0">
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[1.3rem] text-forest-900 mb-1">Booking &amp; ID Policy</h3>
                <p className="text-[0.9rem] text-ink-700">
                  {SITE_INFO.bookingPolicy} Valid government photo ID is required at check-in for
                  all guests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Rooms */}
      <section className={`${SECTION_CLASS} bg-cream-100`}>
        <div className={CONTAINER_CLASS}>
          <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
            <h2 className="text-[2rem] text-forest-900">Explore Other Accommodations</h2>
            <Link
              to="/rooms"
              className="text-[0.92rem] font-semibold text-forest-800 hover:text-gold-600"
            >
              View All Rooms →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {otherRooms.map((item) => (
              <RoomCard key={item.id} room={item} />
            ))}
          </div>
        </div>
      </section>

      <BookingSection selectedRoom={room.name} />
    </>
  );
}
