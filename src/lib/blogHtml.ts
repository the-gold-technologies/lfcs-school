// Prepares a blog post's HTML (already sanitised by the CMS) for the article page: adds ids to
// the H2 headings for the "In this article" links, and serves images resized and lazy-loaded.
import { htmlToText } from "@/lib/content";
import { sizedImage } from "@/lib/image";

export type TocItem = { id: string; label: string };

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "section";

export function prepareBlogHtml(html: string): {
  html: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  const used = new Set<string>();

  const withIds = html.replace(
    /<h2([^>]*)>([\s\S]*?)<\/h2>/g,
    (_m, attrs: string, inner: string) => {
      const label = htmlToText(inner);
      if (!label) return `<h2${attrs}>${inner}</h2>`;
      let id = slug(label);
      for (let n = 2; used.has(id); n++) id = `${slug(label)}-${n}`;
      used.add(id);
      toc.push({ id, label });
      return `<h2${attrs} id="${id}">${inner}</h2>`;
    },
  );

  const withImages = withIds.replace(
    /<img([^>]*?)src="([^"]+)"([^>]*)>/g,
    (_m, before, src, after) => {
      const rest = `${before}${after}`.replace(/\s*\/$/, "");
      return `<img${rest} src="${sizedImage(src, 1400)}" loading="lazy" decoding="async">`;
    },
  );

  return { html: withImages, toc };
}
