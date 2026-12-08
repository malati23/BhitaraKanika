import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import SeoHead from '../components/SeoHead/SeoHead';
import PageBanner from '../components/PageBanner/PageBanner';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import BlogCard from '../components/BlogCard/BlogCard';
import BookingSection from '../components/BookingSection/BookingSection';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';
import { HERO_DATA } from '../data/homestayData';
import { CONTAINER_CLASS, SECTION_CLASS } from '../utils/uiClasses';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      <SeoHead
        title="Travel Blog & Guides | Bhitarkanika Mangroves Home Stay"
        description="Read Bhitarkanika National Park travel guides, seasonal crocodile & birding calendars, 2-day itineraries, packing tips, and homestay stories from Dangamala, Odisha."
        canonicalPath="/blog"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />
      <PageBanner
        title="Bhitarkanika Travel Blog"
        subtitle="Seasonal wildlife calendars, 2-day itineraries, safari tips, and homestay stories from Bankual, Dangamala."
        breadcrumb="Blog"
        backgroundImage={HERO_DATA.image}
      />

      <section className={`${SECTION_CLASS} bg-cream-100`}>
        <div className={CONTAINER_CLASS}>
          <SectionHeader
            eyebrow="Editorial Journal"
            title="Stories, Itineraries &amp; Wildlife Guides"
            subtitle="Everything you need to plan an unforgettable eco-tourism escape to Bhitarkanika National Park and Wildlife Sanctuary."
          />

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-9">
            <div
              className="flex flex-wrap gap-2.5"
              role="tablist"
              aria-label="Blog Categories"
            >
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`py-2 px-3.5 sm:py-[9px] sm:px-5 rounded-full border text-[0.8rem] sm:text-[0.86rem] font-semibold cursor-pointer transition-all duration-[220ms] ${
                    activeCategory === category
                      ? 'bg-forest-900 border-forest-900 text-gold-400'
                      : 'border-cream-300 bg-white text-ink-700 hover:border-forest-700 hover:text-forest-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-[300px]">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog articles..."
                aria-label="Search blog articles"
                className="w-full py-2.5 pl-10 pr-4 rounded-full border border-cream-300 bg-white text-[0.9rem] text-ink-900 focus:outline-none focus:border-forest-700"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-14 px-6 rounded-[18px] bg-white border border-cream-300">
              <h3 className="text-[1.6rem] text-forest-900 mb-2">No matching articles found</h3>
              <p className="text-ink-500 mb-5">
                Try clearing your search filter or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="py-2.5 px-6 rounded-full bg-forest-800 text-cream-50 font-semibold cursor-pointer"
              >
                Show All {BLOG_POSTS.length} Articles
              </button>
            </div>
          )}
        </div>
      </section>

      <BookingSection />
    </>
  );
}
