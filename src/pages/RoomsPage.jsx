import { useState } from 'react';
import PageBanner from '../components/PageBanner/PageBanner';
import RoomsSection from '../components/RoomsSection/RoomsSection';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import BookingSection from '../components/BookingSection/BookingSection';
import { ROOMS_DATA } from '../data/homestayData';
import { CONTAINER_CLASS, SECTION_CLASS } from '../utils/uiClasses';

export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState('AC Room');

  return (
    <>
      <PageBanner
        title="Rooms &amp; Suites"
        subtitle="Comfortable VIP Suites, AC Rooms (₹2499/night), and breezy Non-AC Rooms (₹2099/night) framed by coastal greenery."
        breadcrumb="Rooms"
        backgroundImage={ROOMS_DATA[0].image}
      />

      <RoomsSection onSelectRoom={setSelectedRoom} showViewAllLink={false} />

      <section className={`${SECTION_CLASS} !pt-0`}>
        <div className={CONTAINER_CLASS}>
          <SectionHeader
            eyebrow="At a Glance"
            title="Room Comparison &amp; Tariff Overview"
            subtitle="Transparent accommodation categories tailored for couples, families, and wildlife enthusiasts."
          />

          <div className="bg-white rounded-[22px] border border-cream-300 shadow-[var(--shadow-card-sm)] overflow-hidden">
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
        </div>
      </section>

      <BookingSection selectedRoom={selectedRoom} />
    </>
  );
}
