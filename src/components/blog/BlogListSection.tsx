import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import {
  blogPostPath,
  formatBlogDate,
  readingMinutes,
  type BlogPost,
} from "@/lib/content";
import { sizedImage } from "@/lib/image";
import BlogCard from "./BlogCard";
import BlogCover from "./BlogCover";

// Newest post as the lead card (same layout as the News & Events lead story), the rest as cards
export default function BlogListSection({
  posts,
  logo,
}: {
  posts: BlogPost[];
  logo: string;
}) {
  if (!posts.length) {
    return (
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="font-serif text-2xl text-[#0a192f] mb-2">
            New articles are on the way.
          </p>
          <p className="text-sm text-gray-500">Please check back soon.</p>
        </div>
      </section>
    );
  }

  const [lead, ...rest] = posts;

  return (
    <>
      <section className="pt-10 md:pt-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={blogPostPath(lead.slug)}
            className="group grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] rounded-[28px] overflow-hidden shadow-lg"
          >
            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[400px] overflow-hidden">
              <BlogCover
                src={lead.coverImage ? sizedImage(lead.coverImage, 1200) : null}
                alt={lead.coverImageAlt || lead.title}
                logo={logo}
                eager
                className="group-hover:scale-[1.04] transition-transform duration-700"
              />
              <span className="absolute top-5 left-5 bg-[#dfae19] text-[#0a192f] text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                Latest Article
              </span>
            </div>

            <div className="relative bg-lf-burgundy text-white p-7 md:p-10 flex flex-col justify-center overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute -top-6 right-4 font-serif text-[180px] leading-none text-white/[0.06] select-none"
              >
                &ldquo;
              </span>
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-white/75 mb-4">
                {lead.category && (
                  <>
                    <span className="text-[#dfae19] uppercase tracking-[0.15em] font-bold">
                      {lead.category}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/40" />
                  </>
                )}
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />{" "}
                  {formatBlogDate(lead.publishedAt)}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />{" "}
                  {readingMinutes(lead.content)} min read
                </span>
              </div>
              <h2 className="font-serif text-[24px] md:text-[30px] font-medium leading-snug mb-4">
                {lead.title}
              </h2>
              <p className="whitespace-pre-line text-white/75 text-sm leading-relaxed mb-7">
                {lead.excerpt}
              </p>
              <span className="self-start inline-flex items-center gap-2 bg-[#dfae19] text-[#0a192f] px-5 py-2.5 rounded-[14px] text-sm font-bold group-hover:bg-white transition-colors">
                Read Article <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {rest.length > 0 ? (
        <section className="py-14 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-serif text-[28px] md:text-[36px] font-medium text-[#0a192f] leading-tight">
                More{" "}
                <span className="font-script text-[#dfae19] text-[32px] md:text-[40px] relative inline-block -my-4 pr-1">
                  Articles
                  <svg
                    className="absolute bottom-[4px] left-0 w-full h-[6px]"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 7 Q 50 12 98 3"
                      stroke="#dfae19"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {rest.length} {rest.length === 1 ? "article" : "articles"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {rest.map((post) => (
                <BlogCard key={post.slug} post={post} logo={logo} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="pb-16 md:pb-20 bg-white" />
      )}
    </>
  );
}
