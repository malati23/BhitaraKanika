import SeoHead from '../components/SeoHead/SeoHead';
import PageBanner from '../components/PageBanner/PageBanner';
import AboutSection from '../components/AboutSection/AboutSection';
import FacilitiesSection from '../components/FacilitiesSection/FacilitiesSection';
import BookingSection from '../components/BookingSection/BookingSection';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import { HERO_DATA } from '../data/homestayData';
import { CONTAINER_CLASS, SECTION_CLASS } from '../utils/uiClasses';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Bhitarkanika Mangroves Home Stay, Dangamala"
        description="Learn about Bhitarkanika Mangroves Home Stay in Bankual, Dangamala, Odisha—our forest-side location, SWAD A/C Family Restaurant, and travel routes from Bhubaneswar, Cuttack & Bhadrak."
        canonicalPath="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <PageBanner
        title="About Our Homestay"
        subtitle="Warm Odia hospitality tucked beside the lush mangrove creeks of Dangamala, Bhitarkanika."
        breadcrumb="About"
        backgroundImage={HERO_DATA.image}
      />

      <AboutSection showMoreLink={false} />

      <section className={`${SECTION_CLASS} bg-cream-100`}>
        <div className={CONTAINER_CLASS}>
          <SectionHeader
            eyebrow="Reaching Dangamala"
            title="How to Reach Bhitarkanika Mangroves Home Stay"
            subtitle="Well connected by road and rail from major coastal Odisha hubs, with pickup assistance available on request."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="p-[26px] rounded-[14px] bg-white border border-cream-300 shadow-[var(--shadow-card-sm)]">
              <span className="inline-block text-[0.8rem] font-semibold text-gold-600 uppercase tracking-[0.08em] mb-2.5">
                By Air • ~145 km (4 hrs)
              </span>
              <h3 className="text-[1.4rem] mb-2">From Bhubaneswar Airport (BBI)</h3>
              <p className="text-[0.92rem] text-ink-700">
                Scenic highway drive via Cuttack, Chandikhol, Pattamundai, and Rajnagar straight to
                Bankual, Dangamala. Private cab transfers can be pre-arranged through our desk.
              </p>
            </article>
            <article className="p-[26px] rounded-[14px] bg-white border border-cream-300 shadow-[var(--shadow-card-sm)]">
              <span className="inline-block text-[0.8rem] font-semibold text-gold-600 uppercase tracking-[0.08em] mb-2.5">
                By Rail • ~75 km (2 hrs)
              </span>
              <h3 className="text-[1.4rem] mb-2">From Bhadrak Railway Station</h3>
              <p className="text-[0.92rem] text-ink-700">
                One of the nearest convenient railheads via Chandbali and Rajnagar. Ideal for
                travellers arriving from Kolkata, Howrah, or Visakhapatnam.
              </p>
            </article>
            <article className="p-[26px] rounded-[14px] bg-white border border-cream-300 shadow-[var(--shadow-card-sm)]">
              <span className="inline-block text-[0.8rem] font-semibold text-gold-600 uppercase tracking-[0.08em] mb-2.5">
                By Rail • ~115 km (3 hrs)
              </span>
              <h3 className="text-[1.4rem] mb-2">From Cuttack Junction</h3>
              <p className="text-[0.92rem] text-ink-700">
                Direct road connectivity through Kendrapara and Rajnagar town leading right to the
                forest-side gates of Dangamala Wildlife Sanctuary.
              </p>
            </article>
          </div>
        </div>
      </section>

      <FacilitiesSection showMoreLink={false} />
      <BookingSection />
    </>
  );
}
