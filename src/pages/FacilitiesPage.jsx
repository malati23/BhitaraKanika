import PageBanner from '../components/PageBanner/PageBanner';
import FacilitiesSection from '../components/FacilitiesSection/FacilitiesSection';
import BookingSection from '../components/BookingSection/BookingSection';
import { ABOUT_DATA } from '../data/homestayData';

export default function FacilitiesPage() {
  return (
    <>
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
