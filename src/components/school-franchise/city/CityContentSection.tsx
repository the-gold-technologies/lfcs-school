import { CheckCircle2 } from "lucide-react";
import RichText from "./RichText";
import { paragraphs, type FranchiseSection } from "@/lib/content";

// Same pastel/accent pairs used by the Start a School cards
const palette = [
  { bg: "#fcf5de", color: "#dfae19" },
  { bg: "#edf1e8", color: "#66733a" },
  { bg: "#eff6ff", color: "#3b82f6" },
  { bg: "#fbeff2", color: "#c76785" },
  { bg: "#fbeef1", color: "#842b46" },
];

export default function CityContentSection({
  sections,
}: {
  sections: FranchiseSection[];
}) {
  return (
    <section className="py-16 md:py-20 bg-[#fdfdfc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 flex flex-col gap-5 md:gap-6">
        {sections.map((s, i) => {
          const { bg, color } = palette[i % palette.length];
          return (
            <article
              key={`${i}-${s.heading}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 rounded-[28px] p-6 sm:p-8 md:p-10 border border-white"
              style={{ backgroundColor: bg }}
            >
              <div className="lg:col-span-5 flex gap-4 items-start">
                <span
                  className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center font-serif text-[18px] font-semibold shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
                  style={{ color }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-[24px] md:text-[30px] font-medium text-[#0a192f] leading-snug pt-1">
                  {s.heading}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-[15px] text-gray-600 leading-relaxed lg:pt-2">
                {paragraphs(s.body).map((p, j) => (
                  <p key={j}>
                    <RichText text={p} />
                  </p>
                ))}
                {s.bullets?.length > 0 && (
                  <ul className="space-y-2.5 bg-white/70 rounded-2xl p-4 sm:p-5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 items-start">
                        <CheckCircle2
                          className="w-5 h-5 shrink-0 mt-0.5"
                          style={{ color }}
                          strokeWidth={1.75}
                        />
                        <span className="text-[#0a192f] font-medium">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {paragraphs(s.after).map((p, j) => (
                  <p key={`after-${j}`}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
