import SeoHead from '../components/SeoHead/SeoHead';
import PageBanner from '../components/PageBanner/PageBanner';
import GallerySection from '../components/GallerySection/GallerySection';
import BookingSection from '../components/BookingSection/BookingSection';
import { GALLERY_DATA } from '../data/homestayData';

export default function GalleryPage() {
  return (
    <>
      <SeoHead
        title="Photo Gallery | Bhitarkanika Mangroves Home Stay"
        description="Browse photos of Bhitarkanika Mangroves Home Stay in Dangamala—rooms, SWAD A/C Family Restaurant, garden courtyard, evening sit-outs, mangroves, crocodiles, and birdlife."
        canonicalPath="/gallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />
      <PageBanner
        title="Photo Gallery"
        subtitle="Browse all 24 photos of our Dangamala homestay grounds, rooms, SWAD A/C family restaurant, garden sit-outs, and Bhitarkanika wildlife."
        breadcrumb="Gallery"
        backgroundImage={GALLERY_DATA[12].image}
      />
      <GallerySection showAllLink={false} />
      <BookingSection />
    </>
  );
}
