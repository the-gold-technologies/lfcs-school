import { History, Users } from "lucide-react";
import { paragraphs, type SectionContent } from "@/lib/content";
import { sizedImage } from "@/lib/image";

const statStyles = [
  { Icon: History, color: "text-[#c76785]" },
  { Icon: Users, color: "text-[#dfae19]" },
];

export default function OurStorySection({ data }: { data: SectionContent }) {
  const stats = data.stats as { value: string; label: string }[];
  return (
    <section
      id="our-story"
      className="py-20  bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left: Text Content */}
          <div className="lg:w-1/2 pr-8">
            <span className="text-[#c76785] font-bold text-[12px] tracking-[0.2em] uppercase mb-4 block">
              {data.tagline}
            </span>
            <h2 className="font-serif text-[36px] md:text-[48px] font-medium text-[#0a192f] leading-tight mb-6">
              {data.headline}{" "}
              <span className="font-script text-[#dfae19] text-[44px] md:text-[56px] relative inline-block -my-4 pr-1">
                {data.scriptAccent}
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

            <div className="space-y-6 text-gray-600 text-[15px] leading-relaxed">
              {paragraphs(data.story).map((p) => (
                <p key={p.slice(0, 40)} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 flex gap-8">
              {stats.map(({ value, label }, idx) => {
                const { Icon, color } = statStyles[idx % statStyles.length];
                return (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#fcfdfe] border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
                      <Icon className={`w-6 h-6 ${color}`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a192f] text-[18px]">
                        {value}
                      </h4>
                      <p className="whitespace-pre-line text-[12px] text-gray-500 font-medium uppercase tracking-wide">
                        {label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Images */}
          <div className="lg:w-1/2 relative w-full h-[500px]">
            <div className="absolute top-0 right-0 w-[80%] h-[80%] rounded-[32px] overflow-hidden shadow-2xl z-10 border-8 border-white">
              <img
                loading="lazy"
                decoding="async"
                src={sizedImage(data.storyImage1, 800)}
                alt="Teacher with students at Little Flower"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[60%] h-[55%] rounded-[32px] overflow-hidden shadow-xl z-20 border-8 border-white">
              <img
                loading="lazy"
                decoding="async"
                src={sizedImage(data.storyImage2, 600)}
                alt="Students in a Little Flower classroom"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Playful shapes behind images */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#dfae19]/20 rounded-full z-0"></div>
            <div className="absolute -bottom-10 left-20 w-40 h-40 bg-[#c76785]/10 rounded-full z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
