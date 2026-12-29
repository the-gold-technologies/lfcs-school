import type { Metadata } from "next";
import NewsHeroSection from "@/components/news-&-events/NewsHeroSection";
import BlogListSection from "@/components/blog/BlogListSection";
import JsonLd from "@/components/JsonLd";
import { blogPostPath, getBlogPosts, getPage, getSite } from "@/lib/content";
import {
  absoluteUrl,
  buildPageMetadata,
  heroHeadingTag,
  pageSchemas,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getBlogPosts();
  return buildPageMetadata(
    "blog",
    posts[0]?.ogImage || posts[0]?.coverImage || undefined,
  );
}

export default async function BlogPage() {
  const [posts, { sections: s }, site, headingTag] = await Promise.all([
    getBlogPosts(),
    getPage("blog"),
    getSite(),
    heroHeadingTag("blog"),
  ]);

  const schemas = await pageSchemas("blog", [
    {
      "@type": "Blog",
      name: `${s.BlogHeroSection?.headline ?? ""} ${s.BlogHeroSection?.scriptAccent ?? ""}`.trim(),
      url: absoluteUrl("/blog"),
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        description: p.metaDescription || p.excerpt,
        url: p.canonicalUrl || absoluteUrl(blogPostPath(p.slug)),
        datePublished: p.publishedAt,
        image: p.coverImage || undefined,
      })),
    },
  ]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <JsonLd data={schemas} />
      {/* Same hero as News & Events; its copy is edited under CMS → Pages → Blog */}
      <NewsHeroSection data={s.BlogHeroSection} headingTag={headingTag} />
      <BlogListSection posts={posts} logo={site.logo} />
    </div>
  );
}
