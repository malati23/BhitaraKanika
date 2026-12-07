import SeoHead from '../components/SeoHead/SeoHead';
import PageBanner from '../components/PageBanner/PageBanner';
import BookingSection from '../components/BookingSection/BookingSection';
import LocationMapSection from '../components/LocationMapSection/LocationMapSection';
import { HERO_DATA } from '../data/homestayData';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact & Reservations | Bhitarkanika Mangroves Home Stay"
        description="Contact Bhitarkanika Mangroves Home Stay at Bankual, Dangamal, Rajnagar, Kendrapara, Odisha (+91-8328898151, +91-9937954728) for room inquiries, boat safaris & directions."
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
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
