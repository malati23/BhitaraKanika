import SeoHead from '../components/SeoHead/SeoHead';
import PageBanner from '../components/PageBanner/PageBanner';
import FacilitiesSection from '../components/FacilitiesSection/FacilitiesSection';
import BookingSection from '../components/BookingSection/BookingSection';
import { ABOUT_DATA } from '../data/homestayData';

export default function FacilitiesPage() {
  return (
    <>
      <SeoHead
        title="Facilities & Amenities | Bhitarkanika Mangroves Home Stay"
        description="Discover facilities at Bhitarkanika Mangroves Home Stay: SWAD A/C Family Restaurant, boat safari & guide desk, green garden & boating pond, Wi-Fi, free parking & 24×7 front desk."
        canonicalPath="/facilities"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Facilities', path: '/facilities' },
        ]}
      />
      <PageBanner
        title="Facilities &amp; Services"
        subtitle="Home-cooked Odia meals, safari permit assistance, free parking, and 24-hour host care."
        breadcrumb="Facilities"
        backgroundImage={ABOUT_DATA.image}
      />
      <FacilitiesSection showMoreLink={false} />
      <BookingSection />
    </>
  );
}
