import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { franchiseCityPath, type FranchiseCity } from "@/lib/content";

export default function OtherCitiesSection({
  cities,
}: {
  cities: FranchiseCity[];
}) {
  if (!cities.length) return null;
  return (
    <section className="pb-16 md:pb-20 bg-[#fdfdfc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <span className="text-[#842b46] font-bold text-[12px] tracking-[0.2em] uppercase mb-5 block">
          School Franchise in Other Cities
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={franchiseCityPath(c.slug)}
              className="group flex items-center gap-3 rounded-[20px] border border-gray-100 bg-white p-4 hover:border-lf-burgundy/30 hover:bg-[#fdf7f8] transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-[#edf1e8] group-hover:bg-[#fbeef2] flex items-center justify-center shrink-0 transition-colors">
                <MapPin
                  className="w-5 h-5 text-lf-olive group-hover:text-lf-burgundy transition-colors"
                  strokeWidth={1.75}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-bold text-[#0a192f] group-hover:text-lf-burgundy transition-colors">
                  {c.city}
                </span>
                <span className="block text-[12px] text-gray-500 leading-snug truncate">
                  {c.menuDescription}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-lf-burgundy group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
