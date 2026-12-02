import PageBanner from '../components/PageBanner/PageBanner';
import GallerySection from '../components/GallerySection/GallerySection';
import BookingSection from '../components/BookingSection/BookingSection';
import { GALLERY_DATA } from '../data/homestayData';

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="Photo Gallery"
        subtitle="Browse all 24 photos of our Dangamal homestay grounds, rooms, SWAD A/C family restaurant, garden sit-outs, and Bhitarkanika wildlife."
        breadcrumb="Gallery"
        backgroundImage={GALLERY_DATA[12].image}
      />
      <GallerySection showAllLink={false} />
      <BookingSection />
    </>
  );
}
