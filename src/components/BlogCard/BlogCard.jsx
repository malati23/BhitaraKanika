import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function BlogCard({ post }) {
  return (
    <article className="group flex flex-col bg-white rounded-[20px] overflow-hidden border border-cream-300 shadow-[var(--shadow-card-sm)] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-lg)] hover:border-gold-500/55">
      <Link to={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden block">
        <img
          src={post.image}
          alt={post.imageAlt}
          className="w-full h-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          loading="lazy"
        />
        <span className="absolute top-3.5 left-3.5 py-1 px-3 rounded-full bg-forest-950/84 border border-gold-400/45 text-gold-400 text-[0.72rem] font-semibold uppercase tracking-[0.08em] backdrop-blur-[6px]">
          {post.category}
        </span>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-4 text-[0.8rem] text-ink-500 mb-3">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} className="text-gold-600" aria-hidden="true" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-gold-600" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <h3 className="text-[1.42rem] leading-[1.24] text-forest-900 mb-3">
          <Link
            to={`/blog/${post.slug}`}
            className="transition-colors duration-[220ms] hover:text-forest-700"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-[0.91rem] text-ink-700 leading-[1.65] mb-5">{post.excerpt}</p>

        <div className="mt-auto pt-4 border-t border-cream-200">
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-forest-800 transition-colors duration-[220ms] hover:text-gold-600"
          >
            Read Full Article
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
