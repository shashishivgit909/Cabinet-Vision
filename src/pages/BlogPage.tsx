import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Heart,
  Eye,
  Clock,
  Calendar,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';

export function BlogPage() {
  const [query, setQuery] = useState('');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [expandedId, setExpandedId] = useState<string | null>(BLOG_POSTS[0].id);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BLOG_POSTS;
    return BLOG_POSTS.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.highlights.some((h) => h.toLowerCase().includes(q))
    );
  }, [query]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Light Editorial Blog Header */}
      <section className="border-b border-[#E6DFD2] bg-gradient-to-b from-[#F3EEE4] to-[#FAF7F1] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
            Cabinet Visions Journal
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light text-[#3A352F] sm:text-6xl">Blog</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#665F56]">
            Showroom updates, material insights, vendor news, and thoughtful guidance from our San Jose cabinetry and countertop specialists.
          </p>
        </div>
      </section>

      {/* Search & Posts Listing */}
      <section className="bg-[#FCFBF8] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          {/* Bar: All Posts + Search */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6DFD2] pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="border-b-2 border-[#9C7A54] pb-1 text-xs font-semibold tracking-[0.18em] text-[#3A352F] uppercase">
                All Posts
              </span>
              <span className="text-xs text-[#6E675E]">({filteredPosts.length})</span>
            </div>

            <div className="relative w-full sm:w-72">
              <label htmlFor="blog-search" className="sr-only">
                Search blog posts
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#958D81]"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search posts..."
                className="w-full border border-[#DDD5C7] bg-white py-2.5 pr-4 pl-10 text-sm text-[#3A352F] placeholder:text-[#9C9488] focus:border-[#9C7A54] focus:outline-none"
              />
            </div>
          </div>

          {/* Posts Stack */}
          {filteredPosts.length === 0 ? (
            <div className="mt-12 border border-[#E4DDD0] bg-white p-12 text-center">
              <p className="font-serif text-2xl text-[#3A352F]">No matching articles found</p>
              <p className="mt-2 text-sm text-[#6E675E]">
                Try clearing your search filter to view all Cabinet Visions articles.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 bg-[#9C7A54] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-white uppercase hover:bg-[#826341]"
              >
                Show All Posts
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              {filteredPosts.map((post) => {
                const isLiked = Boolean(likedIds[post.id]);
                const likeCount = post.likes + (isLiked ? 1 : 0);
                const isExpanded = expandedId === post.id;

                return (
                  <article
                    key={post.id}
                    className="overflow-hidden border border-[#E4DDD0] bg-white shadow-xs transition-shadow hover:shadow-xl hover:shadow-[#6E604C]/8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12">
                      {post.image && (
                        <div className="aspect-[16/10] overflow-hidden bg-[#EFEAE0] md:col-span-5 md:aspect-auto">
                          <img
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}

                      <div
                        className={`flex flex-col justify-between p-7 sm:p-9 ${
                          post.image ? 'md:col-span-7' : 'md:col-span-12'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6E675E]">
                            <span className="font-medium text-[#3A352F]">{post.author}</span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#9C7A54]" aria-hidden="true" />
                              {post.date}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#9C7A54]" aria-hidden="true" />
                              {post.readTime}
                            </span>
                          </div>

                          <h2 className="mt-3 font-serif text-3xl leading-snug font-normal text-[#3A352F]">
                            {post.title}
                          </h2>

                          <p className="mt-4 text-sm leading-relaxed text-[#5E574E]">
                            {post.excerpt}
                          </p>
                        </div>

                        {/* Expandable Key Takeaways */}
                        {isExpanded && (
                          <div className="mt-6 border-t border-[#F0EAE0] pt-5">
                            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
                              Key Takeaways from Our Showroom Team
                            </p>
                            <ul className="mt-3 space-y-2.5">
                              {post.highlights.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5E574E]"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7A54]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap items-center gap-4">
                              <Link
                                to="/contact"
                                className="inline-flex items-center gap-1.5 bg-[#9C7A54] px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#826341]"
                              >
                                <span>Ask Our Design Team</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                              <a
                                href={post.originalUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#826341] underline underline-offset-4 hover:text-[#3A352F]"
                              >
                                <span>Original Post Link</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        )}

                        {/* Card Footer Actions */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EAE0] pt-4 text-xs text-[#6E675E]">
                          <div className="flex items-center gap-5">
                            <span className="inline-flex items-center gap-1.5">
                              <Eye className="h-3.5 w-3.5 text-[#958D81]" aria-hidden="true" />
                              <span>{post.views} views</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleLike(post.id)}
                              aria-pressed={isLiked}
                              aria-label={isLiked ? 'Unlike post' : 'Like post'}
                              className={`inline-flex items-center gap-1.5 transition-colors ${
                                isLiked ? 'font-medium text-[#9C7A54]' : 'hover:text-[#3A352F]'
                              }`}
                            >
                              <Heart
                                className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                              <span>
                                {likeCount} {likeCount === 1 ? 'like' : 'likes'}
                              </span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : post.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8F6C46] uppercase transition-colors hover:text-[#3A352F]"
                          >
                            <span>{isExpanded ? 'Hide Summary' : 'Read Highlights'}</span>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
