import type { TocItem } from "@/lib/blogHtml";

// Article body (CMS rich text) with an "In this article" list of its H2 sections on wide screens
export default function BlogArticle({
  html,
  toc,
}: {
  html: string;
  toc: TocItem[];
}) {
  const showToc = toc.length >= 2;
  return (
    <section className="py-12 md:py-16 bg-white">
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 ${showToc ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14" : ""}`}
      >
        {showToc && (
          <aside className="hidden lg:block lg:col-span-4 lg:order-2">
            <nav
              aria-label="In this article"
              className="sticky top-28 rounded-[24px] bg-[#fdf7ee] p-6 border border-[#dfae19]/20"
            >
              <span className="text-[#842b46] font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">
                In This Article
              </span>
              <ol className="space-y-3 text-[13.5px] leading-snug">
                {toc.map((item, i) => (
                  <li key={item.id} className="flex gap-2.5">
                    <span className="font-serif text-lf-gold font-semibold shrink-0 w-5">
                      {i + 1}.
                    </span>
                    <a
                      href={`#${item.id}`}
                      className="text-gray-600 hover:text-lf-burgundy transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        )}

        <article
          className={`blog-content min-w-0 ${showToc ? "lg:col-span-8 lg:order-1" : "max-w-3xl mx-auto"}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </section>
  );
}
