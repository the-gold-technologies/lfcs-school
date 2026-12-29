// Website content, read from lfcs-school-cms with the bundled snapshot as a fallback so the
// site keeps working when the CMS is offline. Refresh the snapshot with
// `node scripts/sync-cms-snapshot.mjs`.
import { cache } from "react";
import snapshot from "@/content/cms-snapshot.json";
import { cmsGet, CmsTag } from "@/lib/cms";

// Section content is edited freely in the CMS, so each component types the fields it reads
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SectionContent = Record<string, any>;

export type PageSeo = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  targetKeywords?: string | null;
  canonicalUrl?: string | null;
  noIndex?: boolean;
  schema?: string | null;
  headingOptions?: string | null;
};

export type PageSlug = keyof typeof snapshot.pages;

export type PageContent = {
  sections: Record<string, SectionContent>;
  seo: PageSeo | null;
};

// Website page slug -> CMS API path (the gallery page's API is separate from the photo collection)
const PAGE_API: Record<PageSlug, string> = {
  home: "/home",
  about: "/about",
  academics: "/academics",
  admissions: "/admissions",
  experience: "/experience",
  "our-school": "/our-school",
  "school-franchise": "/start-school",
  careers: "/careers",
  contact: "/contact",
  "news-and-events": "/news-and-events",
  gallery: "/gallery-page",
  blog: "/blog-page",
};

export const getPage = cache(async (slug: PageSlug): Promise<PageContent> => {
  const fallback = snapshot.pages[slug] as PageContent;
  const res = await cmsGet<Record<string, SectionContent>>(PAGE_API[slug], [
    CmsTag.page(slug),
  ]);
  if (!res) return fallback;
  return {
    // A section missing in the CMS still renders from the snapshot
    sections: { ...fallback.sections, ...res.data },
    seo: (res.seo as PageSeo | null) ?? fallback.seo,
  };
});

// sitemapCustomContent is only set once an admin uploads a sitemap, so the snapshot may not carry it
export type SiteConfig = typeof snapshot.site & {
  sitemapCustomContent?: string | null;
};

export const getSite = cache(async (): Promise<SiteConfig> => {
  const res = await cmsGet<SiteConfig>("/seo/global", [CmsTag.site]);
  if (!res) return snapshot.site;
  return {
    ...snapshot.site,
    ...res.data,
    socialLinks: {
      ...snapshot.site.socialLinks,
      ...(res.data.socialLinks ?? {}),
    },
  };
});

export type NavLink = {
  id: string;
  label: string;
  url: string;
  type: string;
  parent: string;
  order: number;
  description?: string | null;
  image?: string | null;
};

export const getNavLinks = cache(async (): Promise<NavLink[]> => {
  const res = await cmsGet<NavLink[]>("/nav-links", [CmsTag.site]);
  const links = res?.data ?? (snapshot.navLinks as NavLink[]);
  return [...links].sort((a, b) => a.order - b.order);
});

export type Campus = {
  name: string;
  city: string;
  state: string;
  address: string;
  img: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
};

export const getCampuses = cache(async (): Promise<Campus[]> => {
  type Row = Campus & {
    website: string | null;
    instagram: string | null;
    facebook: string | null;
    youtube: string | null;
  };
  const res = await cmsGet<Row[]>("/campuses", [CmsTag.campuses]);
  const rows = (res?.data ?? snapshot.campuses) as Row[];
  // Empty strings mean "no link" in the CMS; the cards only render links that exist
  return rows.map((c) => ({
    name: c.name,
    city: c.city,
    state: c.state,
    address: c.address,
    img: c.img,
    website: c.website || undefined,
    instagram: c.instagram || undefined,
    facebook: c.facebook || undefined,
    youtube: c.youtube || undefined,
  }));
});

export type NewsItem = {
  title: string;
  excerpt: string;
  date: string;
  img: string;
  source: string;
  url: string;
};

export const getNews = cache(async (): Promise<NewsItem[]> => {
  const res = await cmsGet<NewsItem[]>("/news", [CmsTag.news]);
  return (res?.data ?? snapshot.news).map(
    ({ title, excerpt, date, img, source, url }) => ({
      title,
      excerpt,
      date,
      img,
      source,
      url,
    }),
  );
});

export type GalleryPhoto = { src: string; caption: string; category: string };

export const getGallery = cache(async (): Promise<GalleryPhoto[]> => {
  const res = await cmsGet<GalleryPhoto[]>("/gallery", [CmsTag.gallery]);
  return (res?.data ?? snapshot.gallery).map(({ src, caption, category }) => ({
    src,
    caption,
    category,
  }));
});

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  category: string;
};

export type Topper = { name: string; percent: string; image: string };

// Board toppers grouped by class, in the order they are listed in the CMS
export const getToppers = cache(
  async (): Promise<{ classX: Topper[]; classXII: Topper[] }> => {
    type Row = {
      examType: string;
      studentName: string;
      percentageOrRank: string;
      studentPhoto: string | null;
    };
    const res = await cmsGet<Row[]>("/results", [CmsTag.results]);
    const rows = (res?.data ?? snapshot.results) as Row[];
    const toTopper = (r: Row): Topper => ({
      name: r.studentName,
      percent: r.percentageOrRank,
      image: r.studentPhoto ?? "",
    });
    return {
      classX: rows.filter((r) => r.examType === "CBSE 10th").map(toTopper),
      classXII: rows.filter((r) => r.examType === "CBSE 12th").map(toTopper),
    };
  },
);

// "School Franchise in <City>" landing pages (CMS → Franchise Cities). Copy may contain
// **double asterisks** around bold keywords.
export type FranchiseSection = {
  heading: string;
  body: string;
  bullets: string[];
  after: string;
};

export type FranchiseCity = {
  slug: string;
  city: string;
  menuDescription: string;
  title: string;
  intro: string;
  heroImage: string | null;
  heroImageAlt: string | null;
  sections: FranchiseSection[];
  ctaHeading: string;
  ctaText: string;
  faqs: { q: string; a: string }[];
  showInMenu: boolean;
  order: number;
  metaTitle: string | null;
  metaDescription: string | null;
  targetKeywords: string | null;
  canonicalUrl: string | null;
  noIndex: boolean;
  ogImage: string | null;
  schema: string | null;
  updatedAt?: string;
};

export const franchiseCityPath = (slug: string) => `/school-franchise/${slug}`;

// Published city pages only (the CMS filters out drafts), in menu order
export const getFranchiseCities = cache(async (): Promise<FranchiseCity[]> => {
  const res = await cmsGet<FranchiseCity[]>("/franchise-cities", [
    CmsTag.franchiseCities,
  ]);
  const rows = (res?.data ?? snapshot.franchiseCities) as (FranchiseCity & {
    isPublished?: boolean;
  })[];
  return rows
    .filter((c) => c.isPublished !== false)
    .map((c) => ({
      ...c,
      sections: Array.isArray(c.sections) ? c.sections : [],
      faqs: Array.isArray(c.faqs) ? c.faqs : [],
    }))
    .sort((a, b) => a.order - b.order);
});

// The Start a School menu item lists the published cities marked "Show in menu" as its
// dropdown, so admins manage them in one place (CMS → Franchise Cities)
export function withFranchiseCityMenu(
  links: NavLink[],
  cities: FranchiseCity[],
): NavLink[] {
  const parent = links.find(
    (l) => l.url === "/school-franchise" && l.type !== "Action Button",
  );
  if (!parent) return links;
  const items: NavLink[] = cities
    .filter((c) => c.showInMenu)
    .map((c, i) => ({
      id: `nav-franchise-${c.slug}`,
      label: `School Franchise in ${c.city}`,
      url: franchiseCityPath(c.slug),
      type: "Dropdown Item",
      parent: parent.id,
      order: i + 1,
      description: c.menuDescription || null,
      image: null,
    }));
  return [...links.filter((l) => l.parent !== parent.id), ...items];
}

export const getFranchiseCity = async (slug: string) =>
  (await getFranchiseCities()).find((c) => c.slug === slug);

// Blog posts (CMS → Blog). `content` is HTML from the CMS rich text editor, sanitised by the
// CMS when the post is saved.
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  coverImageAlt: string | null;
  category: string;
  author: string;
  publishedAt: string;
  ctaHeading: string;
  ctaText: string;
  ctaButtonText: string;
  ctaButtonLink: string;
  faqs: { q: string; a: string }[];
  metaTitle: string | null;
  metaDescription: string | null;
  targetKeywords: string | null;
  canonicalUrl: string | null;
  noIndex: boolean;
  ogImage: string | null;
  schema: string | null;
  updatedAt?: string;
};

export const blogPostPath = (slug: string) => `/blog/${slug}`;

// Published posts that are already due (the CMS filters drafts and future dates), newest first
export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const res = await cmsGet<BlogPost[]>("/blog-posts", [CmsTag.blogPosts]);
  const rows = (res?.data ?? snapshot.blogPosts) as (BlogPost & {
    isPublished?: boolean;
  })[];
  const now = Date.now();
  return rows
    .filter(
      (p) =>
        p.isPublished !== false && new Date(p.publishedAt).getTime() <= now,
    )
    .map((p) => ({ ...p, faqs: Array.isArray(p.faqs) ? p.faqs : [] }))
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
});

export const getBlogPost = async (slug: string) =>
  (await getBlogPosts()).find((p) => p.slug === slug);

export const htmlToText = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

// About 200 words a minute, the same estimate the CMS editor shows
export const readingMinutes = (html: string) =>
  Math.max(
    1,
    Math.round(htmlToText(html).split(" ").filter(Boolean).length / 200),
  );

export const formatBlogDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

// Splits a CMS textarea into paragraphs (blank line between paragraphs)
export function paragraphs(text: string | undefined | null): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

// Some headings show only the last word of the CMS "script accent" in the script font
// ("of <Schools>"); returns [leading words, last word]
export function splitLastWord(
  text: string | undefined | null,
): [string, string] {
  const words = (text ?? "").trim().split(/\s+/);
  const last = words.pop() ?? "";
  return [words.join(" "), last];
}

// Headings that wrap after a comma ("Empowering Minds, / Nurturing"); returns [up to and
// including the comma, the rest] or ["", text] when there is no comma
export function splitAfterComma(
  text: string | undefined | null,
): [string, string] {
  const value = (text ?? "").trim();
  const at = value.indexOf(",");
  return at < 0
    ? ["", value]
    : [value.slice(0, at + 1), value.slice(at + 1).trim()];
}

// Headings that show only the first word of the "script accent" in the script font
// ("<Journey> with LFCS"); returns [first word, remaining words]
export function splitFirstWord(
  text: string | undefined | null,
): [string, string] {
  const [first = "", ...rest] = (text ?? "").trim().split(/\s+/);
  return [first, rest.join(" ")];
}

// Headings that wrap after their first sentence ("Start a School. / Shape a"); returns
// [first sentence, the rest] or [text, ""] when there is only one sentence
export function splitAfterSentence(
  text: string | undefined | null,
): [string, string] {
  const value = (text ?? "").trim();
  const at = value.indexOf(". ");
  return at < 0
    ? [value, ""]
    : [value.slice(0, at + 1), value.slice(at + 2).trim()];
}
