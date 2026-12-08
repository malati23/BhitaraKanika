import { useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import SeoHead, { DEFAULT_OG_IMAGE, SITE_URL } from '../components/SeoHead/SeoHead';
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  User,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import PageBanner from '../components/PageBanner/PageBanner';
import BlogCard from '../components/BlogCard/BlogCard';
import BookingSection from '../components/BookingSection/BookingSection';
import { BLOG_POSTS } from '../data/blogData';
import {
  BTN_FOREST,
  BTN_GOLD,
  CONTAINER_CLASS,
  SECTION_CLASS,
} from '../utils/uiClasses';

const INPUT_CLASS =
  'w-full py-3 px-3.5 rounded-lg border-[1.5px] border-cream-300 bg-cream-50 text-ink-900 text-[0.94rem] transition-all duration-[220ms] focus:outline-none focus:border-forest-700 focus:bg-white focus:shadow-[0_0_0_3px_rgba(39,81,60,0.14)]';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const postIndex = BLOG_POSTS.findIndex((item) => item.slug === slug);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : null;

  const [commentsBySlug, setCommentsBySlug] = useState({});
  const [commentForm, setCommentForm] = useState({
    name: '',
    email: '',
    website: '',
    comment: '',
    saveInfo: false,
  });
  const [commentError, setCommentError] = useState('');

  const articleSchemas = useMemo(() => {
    if (!post) return [];
    return [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: '2025-09-12',
        dateModified: '2025-09-12',
        author: {
          '@type': 'Organization',
          name: 'Bhitarkanika Mangroves Home Stay',
        },
        publisher: {
          '@id': `${SITE_URL}/#lodging`,
        },
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        image: DEFAULT_OG_IMAGE,
      },
    ];
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost =
    postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;
  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id).slice(0, 3);
  const postComments = commentsBySlug[post.slug] || [];

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (
      !commentForm.name.trim() ||
      !commentForm.email.trim() ||
      !commentForm.comment.trim()
    ) {
      setCommentError('Please fill in your name, email, and comment.');
      return;
    }
    setCommentError('');
    const newComment = {
      id: Date.now(),
      name: commentForm.name.trim(),
      date: 'Just now',
      text: commentForm.comment.trim(),
    };
    setCommentsBySlug((prev) => ({
      ...prev,
      [post.slug]: [...(prev[post.slug] || []), newComment],
    }));
    setCommentForm((prev) => ({
      ...prev,
      comment: '',
      ...(prev.saveInfo ? {} : { name: '', email: '', website: '' }),
    }));
  };

  return (
    <>
      <SeoHead
        title={`${post.title} | Bhitarkanika Mangroves Home Stay`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        ogImageAlt={post.imageAlt}
        articleMeta={{ publishedTime: '2025-09-12T00:00:00+05:30' }}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        extraSchemas={articleSchemas}
      />
      <PageBanner
        title={post.title}
        subtitle={`${post.category} • Posted by ${post.author} • ${post.date}`}
        breadcrumb="Blog Article"
        backgroundImage={post.image}
      />

      <article className={SECTION_CLASS}>
        <div className={`${CONTAINER_CLASS} max-w-[880px]`}>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest-800 mb-7 transition-colors duration-[220ms] hover:text-gold-600"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to All Blog Articles
          </Link>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5 py-3.5 px-4 sm:py-4 sm:px-5 rounded-[14px] bg-cream-100 border border-cream-300 text-[0.8rem] sm:text-[0.86rem] text-ink-700 mb-7 sm:mb-8">
            <span className="inline-flex items-center gap-1.5 font-medium text-forest-900">
              <User size={15} className="text-gold-600" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={15} className="text-gold-600" aria-hidden="true" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} className="text-gold-600" aria-hidden="true" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageSquare size={15} className="text-gold-600" aria-hidden="true" />
              {postComments.length === 0
                ? 'No Comments'
                : `${postComments.length} Comment${postComments.length > 1 ? 's' : ''}`}
            </span>
            <span className="py-1 px-3 rounded-full bg-forest-900 text-gold-400 text-[0.74rem] font-semibold uppercase tracking-[0.08em]">
              {post.category}
            </span>
          </div>

          <div className="rounded-[20px] overflow-hidden border border-cream-300 shadow-[var(--shadow-card-md)] mb-9">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="w-full max-h-[460px] object-cover"
            />
          </div>

          <div className="flex flex-col gap-7 sm:gap-9">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[1.45rem] sm:text-[1.85rem] text-forest-900 mb-3 sm:mb-3.5">
                  {section.heading}
                </h2>

                {section.paragraphs &&
                  section.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-ink-700 text-[1rem] leading-[1.78] mb-3.5">
                      {text}
                    </p>
                  ))}

                {section.subgroups && (
                  <div
                    className={`grid grid-cols-1 gap-4 my-3 ${
                      section.subgroups.length === 3
                        ? 'md:grid-cols-3'
                        : 'md:grid-cols-2'
                    }`}
                  >
                    {section.subgroups.map((group) => (
                      <div
                        key={group.label}
                        className="p-5 rounded-[14px] bg-cream-100 border border-cream-300"
                      >
                        <h3 className="text-[1.25rem] text-forest-900 mb-3">{group.label}</h3>
                        <ul className="flex flex-col gap-2.5">
                          {group.bullets.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-ink-700 text-[0.94rem] leading-[1.6]"
                            >
                              <CheckCircle2
                                size={17}
                                className="text-gold-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {section.verdict && (
                  <p className="mt-4 py-3.5 px-5 rounded-[12px] bg-forest-100 border border-forest-600/25 text-forest-900 font-semibold text-[0.96rem]">
                    {section.verdict}
                  </p>
                )}

                {section.bullets && (
                  <ul className="flex flex-col gap-3 mt-2">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-[12px] bg-cream-100 border border-cream-300 text-ink-700 text-[0.96rem] leading-[1.65]"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-gold-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Post Navigation (Previous / Next) */}
          {(prevPost || nextPost) && (
            <nav
              className="mt-12 pt-8 border-t border-cream-300 grid grid-cols-1 sm:grid-cols-2 gap-4"
              aria-label="Post navigation"
            >
              {prevPost ? (
                <Link
                  to={`/blog/${prevPost.slug}`}
                  className="p-5 rounded-[14px] bg-cream-100 border border-cream-300 transition-colors duration-[220ms] hover:border-forest-700"
                >
                  <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-gold-600 mb-1.5">
                    <ArrowLeft size={14} aria-hidden="true" />
                    Previous Post
                  </span>
                  <h3 className="text-[1.15rem] text-forest-900 leading-[1.3]">
                    {prevPost.title}
                  </h3>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="p-5 rounded-[14px] bg-cream-100 border border-cream-300 text-left sm:text-right transition-colors duration-[220ms] hover:border-forest-700"
                >
                  <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-gold-600 mb-1.5">
                    Next Post
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  <h3 className="text-[1.15rem] text-forest-900 leading-[1.3]">
                    {nextPost.title}
                  </h3>
                </Link>
              )}
            </nav>
          )}

          {/* Stay CTA */}
          <div className="mt-10 p-6 sm:p-8 rounded-[20px] bg-forest-900 text-cream-50 border border-gold-400/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-[1.45rem] sm:text-[1.65rem] text-cream-50 mb-1">
                Ready to Experience Bhitarkanika?
              </h3>
              <p className="text-cream-50/78 text-[0.9rem] sm:text-[0.94rem]">
                Reserve our VIP Suite, AC Rooms (₹2499/night), or Non-AC Rooms (₹2099/night) in
                Bankual, Dangamala.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto shrink-0">
              <a href="#booking" className={`${BTN_GOLD} w-full sm:w-auto`}>
                Book Your Stay
              </a>
              <Link to="/rooms" className={`${BTN_FOREST} w-full sm:w-auto`}>
                View Rooms
              </Link>
            </div>
          </div>

          {/* Comments & Leave a Reply */}
          <section className="mt-12 p-6 sm:p-8 rounded-[20px] bg-white border border-cream-300 shadow-[var(--shadow-card-sm)]">
            <h3 className="text-[1.75rem] text-forest-900 mb-2">Comments</h3>
            {postComments.length === 0 ? (
              <p className="text-ink-500 text-[0.94rem] mb-6">
                No comments yet. Why don’t you start the discussion?
              </p>
            ) : (
              <ul className="flex flex-col gap-3.5 mb-7">
                {postComments.map((item) => (
                  <li
                    key={item.id}
                    className="p-4 rounded-[12px] bg-cream-100 border border-cream-300"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <strong className="text-forest-900">{item.name}</strong>
                      <span className="text-[0.78rem] text-ink-500">{item.date}</span>
                    </div>
                    <p className="text-ink-700 text-[0.93rem]">{item.text}</p>
                  </li>
                ))}
              </ul>
            )}

            <h4 className="text-[1.45rem] text-forest-900 mb-1">Leave a Reply</h4>
            <p className="text-[0.86rem] text-ink-500 mb-5">
              Your email address will not be published. Required fields are marked *
            </p>

            <form className="flex flex-col gap-4" onSubmit={handleCommentSubmit} noValidate>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="comment-text" className="text-[0.84rem] font-semibold text-forest-900">
                  Comment *
                </label>
                <textarea
                  id="comment-text"
                  rows="4"
                  className={INPUT_CLASS}
                  placeholder="Write your thoughts or travel questions..."
                  value={commentForm.comment}
                  onChange={(e) =>
                    setCommentForm((prev) => ({ ...prev, comment: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="comment-name" className="text-[0.84rem] font-semibold text-forest-900">
                    Name *
                  </label>
                  <input
                    id="comment-name"
                    type="text"
                    className={INPUT_CLASS}
                    value={commentForm.name}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="comment-email" className="text-[0.84rem] font-semibold text-forest-900">
                    Email *
                  </label>
                  <input
                    id="comment-email"
                    type="email"
                    className={INPUT_CLASS}
                    value={commentForm.email}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="comment-website" className="text-[0.84rem] font-semibold text-forest-900">
                    Website
                  </label>
                  <input
                    id="comment-website"
                    type="url"
                    className={INPUT_CLASS}
                    value={commentForm.website}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-[0.88rem] text-ink-700 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-forest-800 cursor-pointer"
                  checked={commentForm.saveInfo}
                  onChange={(e) =>
                    setCommentForm((prev) => ({ ...prev, saveInfo: e.target.checked }))
                  }
                />
                <span>
                  Save my name, email, and website in this browser for the next time I comment.
                </span>
              </label>

              {commentError && (
                <span className="text-[0.82rem] text-[#b42318] font-medium">
                  {commentError}
                </span>
              )}

              <div>
                <button type="submit" className={BTN_FOREST}>
                  Post Comment
                </button>
              </div>
            </form>
          </section>
        </div>
      </article>

      <section className={`${SECTION_CLASS} bg-cream-100`}>
        <div className={CONTAINER_CLASS}>
          <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
            <h2 className="text-[2.1rem] text-forest-900">More from Bhitarkanika Blog</h2>
            <Link
              to="/blog"
              className="text-[0.92rem] font-semibold text-forest-800 hover:text-gold-600"
            >
              View All Articles →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedPosts.map((item) => (
              <BlogCard key={item.id} post={item} />
            ))}
          </div>
        </div>
      </section>

      <BookingSection />
    </>
  );
}
