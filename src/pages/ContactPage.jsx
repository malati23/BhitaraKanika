import PageBanner from '../components/PageBanner/PageBanner';
import BookingSection from '../components/BookingSection/BookingSection';
import LocationMapSection from '../components/LocationMapSection/LocationMapSection';
import { HERO_DATA } from '../data/homestayData';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact &amp; Reservations"
        subtitle="Reach our Dangamal homestay desk for room availability, group packages, and boat safari inquiries."
        breadcrumb="Contact"
        backgroundImage={HERO_DATA.image}
      />
      <BookingSection />
      <LocationMapSection />
    </>
  );
}
