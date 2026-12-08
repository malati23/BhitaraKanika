import SeoHead from '../components/SeoHead/SeoHead';
import PageBanner from '../components/PageBanner/PageBanner';
import ExploreSection from '../components/ExploreSection/ExploreSection';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import BookingSection from '../components/BookingSection/BookingSection';
import { EXPLORE_EXPERIENCES, NEARBY_ATTRACTIONS } from '../data/homestayData';
import { CONTAINER_CLASS, SECTION_CLASS } from '../utils/uiClasses';

export default function AttractionsPage() {
  return (
    <>
      <SeoHead
        title="Attractions & Boat Safari | Bhitarkanika Mangroves Home Stay"
        description="Explore Bhitarkanika National Park trails, Dangamala Crocodile Farm, Bagagahana Bird Sanctuary, Habalikhati Beach, and creek boat safaris from our Dangamala homestay."
        canonicalPath="/attractions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Attractions', path: '/attractions' },
        ]}
      />
      <PageBanner
        title="Explore Bhitarkanika"
        subtitle="Embark on serene mangrove creek boat safaris, crocodile spotting, and birding tours right from Dangamala."
        breadcrumb="Attractions"
        backgroundImage={EXPLORE_EXPERIENCES[0].image}
      />

      <ExploreSection showAllAttractionsLink={false} />

      <section className={`${SECTION_CLASS} bg-cream-100`}>
        <div className={CONTAINER_CLASS}>
          <SectionHeader
            eyebrow="Around the Sanctuary"
            title="Key Attractions Near Our Homestay"
            subtitle="Everything worth discovering in Bhitarkanika National Park lies within easy reach of Bankual, Dangamala."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {NEARBY_ATTRACTIONS.map((place) => (
              <article
                key={place.name}
                className="p-7 rounded-[14px] bg-white border border-cream-300 shadow-[var(--shadow-card-sm)]"
              >
                <div className="flex items-center justify-between gap-3 mb-2.5 flex-wrap">
                  <h3 className="text-[1.45rem]">{place.name}</h3>
                  <span className="py-1 px-3 rounded-full bg-forest-100 text-forest-800 text-[0.78rem] font-semibold">
                    {place.distance}
                  </span>
                </div>
                <p className="text-ink-700 text-[0.94rem]">{place.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingSection />
    </>
  );
}
