import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnquiryModalProvider from "@/components/school-franchise/EnquiryModalProvider";
import EnquiryFormSection from "@/components/school-franchise/EnquiryFormSection";
import StartSchoolFaqSection from "@/components/school-franchise/StartSchoolFaqSection";
import CityCTASection from "@/components/school-franchise/city/CityCTASection";
import BlogPostHero from "@/components/blog/BlogPostHero";
import BlogArticle from "@/components/blog/BlogArticle";
import BlogCard from "@/components/blog/BlogCard";
import JsonLd from "@/components/JsonLd";
import {
  blogPostPath,
  getBlogPost,
  getBlogPosts,
  getPage,
  getSite,
  htmlToText,
  type BlogPost,
} from "@/lib/content";
import { prepareBlogHtml } from "@/lib/blogHtml";
import { absoluteUrl, faqSchema, parseCmsSchema, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Posts written in the CMS after a deploy are rendered on first visit, then cached; deleted
// or unpublished posts return 404
export async function generateStaticParams() {
  return (await getBlogPosts()).map((p) => ({ slug: p.slug }));
}

// SEO fields come from CMS → Blog; empty fields fall back to the post content
function seoFor(post: BlogPost, siteTitle: string, defaultImage?: string) {
  const summary = post.excerpt || htmlToText(post.content);
  return {
    title: post.metaTitle || `${post.title} | ${siteTitle}`,
    description:
      post.metaDescription ||
      (summary.length > 160
        ? `${summary.slice(0, 157).trimEnd()}...`
        : summary),
    url: post.canonicalUrl || absoluteUrl(blogPostPath(post.slug)),
    image: post.ogImage || post.coverImage || defaultImage,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  if (!post) return {};
  const site = await getSite();
  const seo = seoFor(post, site.siteTitle, site.logo || undefined);
  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: post.targetKeywords
      ?.split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    alternates: { canonical: seo.url },
    robots: post.noIndex ? { index: false, follow: true } : undefined,
    authors: [{ name: post.author || "Little Flower Group of Schools" }],
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "Little Flower Group of Schools",
      title: seo.title,
      description: seo.description,
      url: seo.url,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category || undefined,
      images: seo.image
        ? [{ url: seo.image, alt: post.coverImageAlt || post.title }]
        : undefined,
    },
    twitter: {
      card: seo.image ? "summary_large_image" : "summary",
      title: seo.title,
      description: seo.description,
      images: seo.image ? [seo.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const slug = (await params).slug;
  const [post, posts, { sections: s }, site] = await Promise.all([
    getBlogPost(slug),
    getBlogPosts(),
    getPage("school-franchise"),
    getSite(),
  ]);
  if (!post) notFound();

  const seo = seoFor(post, site.siteTitle, site.logo || undefined);
  const { html, toc } = prepareBlogHtml(post.content);
  // The CTA's default button, email and image are shared with the Start a School page
  const finalCta = s.StartSchoolFinalCTASection;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const author = post.author
    ? { "@type": "Person", name: post.author }
    : { "@id": `${SITE_URL}/#organization` };

  const schemas = [
    {
      "@type": "BlogPosting",
      "@id": `${seo.url}#article`,
      mainEntityOfPage: seo.url,
      url: seo.url,
      headline: post.title,
      description: seo.description,
      image: seo.image ? [seo.image] : undefined,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      articleSection: post.category || undefined,
      keywords: post.targetKeywords || undefined,
      wordCount: htmlToText(post.content).split(" ").filter(Boolean).length,
      author,
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: absoluteUrl("/blog"),
        },
        { "@type": "ListItem", position: 3, name: post.title, item: seo.url },
      ],
    },
    ...(post.faqs.length ? [faqSchema(post.faqs)] : []),
    ...parseCmsSchema(post.schema),
  ];

  return (
    <EnquiryModalProvider
      form={<EnquiryFormSection data={s.EnquiryFormSection} />}
    >
      <div className="min-h-screen bg-white font-sans text-gray-800">
        <JsonLd data={schemas} />
        <BlogPostHero post={post} />
        <BlogArticle html={html} toc={toc} />
        {(post.ctaHeading || post.ctaText) && (
          <CityCTASection
            heading={post.ctaHeading}
            text={post.ctaText}
            buttonText={post.ctaButtonText || finalCta.buttonText}
            buttonHref={post.ctaButtonLink || undefined}
            contactEmail={finalCta.contactEmail}
            bgImage={finalCta.bgImage}
          />
        )}
        {post.faqs.length > 0 && (
          <StartSchoolFaqSection
            data={{
              tagline: "FAQs",
              headline: "Frequently Asked",
              scriptAccent: "Questions",
              description: "",
              faqs: post.faqs,
            }}
          />
        )}
        {related.length > 0 && (
          <section className="py-14 md:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-[#dfae19] font-bold text-[12px] tracking-[0.2em] uppercase mb-3 block">
                Keep Reading
              </span>
              <h2 className="font-serif text-[28px] md:text-[36px] font-medium text-[#0a192f] leading-tight mb-8">
                More from the{" "}
                <span className="font-script text-lf-burgundy text-[32px] md:text-[42px] relative inline-block -my-4 pr-1">
                  Blog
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} logo={site.logo} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </EnquiryModalProvider>
  );
}
