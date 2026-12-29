import Link from "next/link";
import { CalendarDays, ChevronRight, Clock, UserRound } from "lucide-react";
import {
  formatBlogDate,
  htmlToText,
  readingMinutes,
  type BlogPost,
} from "@/lib/content";
import { sizedImage } from "@/lib/image";

function HeroText({
  post,
  showExcerpt,
}: {
  post: BlogPost;
  showExcerpt: boolean;
}) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-[12px] font-bold tracking-[0.2em] uppercase mb-5"
      >
        <Link
          href="/blog"
          className="text-[#dfae19] hover:text-lf-burgundy transition-colors"
        >
          Blog
        </Link>
        {post.category && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-500">{post.category}</span>
          </>
        )}
      </nav>

      <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-medium leading-[1.25] mb-5 text-[#0a192f]">
        {post.title}
      </h1>

      {showExcerpt && (
        <p className="whitespace-pre-line text-[15px] md:text-base text-gray-700 leading-relaxed mb-6">
          {post.excerpt}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs md:text-[13px] font-semibold text-gray-600">
        <span className="flex items-center gap-1.5">
          <UserRound className="w-4 h-4 text-lf-burgundy" />
          {post.author || "Little Flower Group of Schools"}
        </span>
        <span className="w-1 h-1 rounded-full bg-gray-400" />
        <span className="flex items-center gap-1.5">
          <CalendarDays className="w-4 h-4 text-lf-burgundy" />
          <time dateTime={post.publishedAt}>
            {formatBlogDate(post.publishedAt)}
          </time>
        </span>
        <span className="w-1 h-1 rounded-full bg-gray-400" />
        <span className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-lf-burgundy" />
          {readingMinutes(post.content)} min read
        </span>
      </div>
    </>
  );
}

export default function BlogPostHero({ post }: { post: BlogPost }) {
  // The summary is often the article's opening paragraph; don't print it twice
  const showExcerpt = Boolean(
    post.excerpt && !htmlToText(post.content).startsWith(post.excerpt.trim()),
  );

  // With a cover image: the image fills the hero and the text sits on a white fade on the
  // left, the same treatment as the home page hero
  if (post.coverImage) {
    return (
      <section className="relative min-h-[560px] md:min-h-[600px] lg:min-h-[640px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={sizedImage(post.coverImage, 1920)}
            alt={post.coverImageAlt || post.title}
            fetchPriority="high"
            className="hero-bg absolute inset-0 w-full h-full object-cover object-right"
          />
          <div className="absolute inset-y-0 left-0 w-full md:w-[75%] lg:w-[60%] bg-gradient-to-r from-white/95 via-white/85 to-white/40 md:to-transparent"></div>
          {/* Keeps the transparent header readable over the photo */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 pt-28 md:pt-32 pb-12 md:pb-16">
          <div className="w-full md:max-w-[560px] lg:max-w-[600px]">
            <HeroText post={post} showExcerpt={showExcerpt} />
          </div>
        </div>
      </section>
    );
  }

  // Without a cover image: the cream hero used across the site
  return (
    <section className="relative bg-[#fefdfa] pt-28 md:pt-36 pb-10 md:pb-12 overflow-hidden">
      <div className="hidden md:block absolute top-[-10%] right-[-5%] w-[40%] h-[60%] bg-[#dfae19]/[0.07] blur-[120px] rounded-full pointer-events-none"></div>
      <div className="hidden md:block absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#842b46]/[0.05] blur-[120px] rounded-full pointer-events-none"></div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="w-full md:max-w-[600px]">
          <HeroText post={post} showExcerpt={showExcerpt} />
        </div>
      </div>
    </section>
  );
}
