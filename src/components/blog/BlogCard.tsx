import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import {
  blogPostPath,
  formatBlogDate,
  readingMinutes,
  type BlogPost,
} from "@/lib/content";
import { sizedImage } from "@/lib/image";
import BlogCover from "./BlogCover";

// Post card on /blog and under "More from the Blog" on a post
export default function BlogCard({
  post,
  logo,
}: {
  post: BlogPost;
  logo: string;
}) {
  return (
    <Link
      href={blogPostPath(post.slug)}
      className="group flex flex-col h-full rounded-[24px] overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <BlogCover
          src={post.coverImage ? sizedImage(post.coverImage, 700) : null}
          alt={post.coverImageAlt || post.title}
          logo={logo}
          className="group-hover:scale-[1.04] transition-transform duration-500"
        />
        {post.category && (
          <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-[0.15em] text-lf-olive bg-white/95 px-3 py-1 rounded-full">
            {post.category}
          </span>
        )}
      </div>
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 text-xs font-semibold text-gray-400 mb-3">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5" />{" "}
            {formatBlogDate(post.publishedAt)}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> {readingMinutes(post.content)} min
            read
          </span>
        </div>
        <h3 className="font-serif text-[20px] md:text-[22px] font-medium text-[#0a192f] leading-snug mb-3 group-hover:text-lf-burgundy transition-colors">
          {post.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
          {post.excerpt}
        </p>
        <span className="mt-auto self-start inline-flex items-center gap-1.5 text-sm font-bold text-[#0a192f] border-b-2 border-[#dfae19] pb-0.5 group-hover:text-lf-burgundy transition-colors">
          Read Article{" "}
          <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
