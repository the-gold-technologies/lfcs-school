import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import EnquiryCTAButton from "../EnquiryCTAButton";
import RichText from "./RichText";
import { paragraphs, type FranchiseCity } from "@/lib/content";

// The full title stays in the H1 for SEO; only the city name inside it gets the script accent
function splitOnCity(title: string, city: string): [string, string, string] {
  const at = title.indexOf(city);
  if (at < 0) return [title, "", ""];
  return [title.slice(0, at), city, title.slice(at + city.length)];
}

export default function CityHeroSection({
  city,
  image,
  buttonText,
}: {
  city: FranchiseCity;
  image: string;
  buttonText: string;
}) {
  const [before, accent, after] = splitOnCity(city.title, city.city);
  return (
    <section className="relative flex items-center bg-[#fefdfa] pt-28 md:pt-32 pb-16 md:pb-20 overflow-hidden">
      <div className="hidden md:block absolute top-[-10%] right-[-5%] w-[40%] h-[60%] bg-[#dfae19]/[0.07] blur-[120px] rounded-full pointer-events-none"></div>
      <div className="hidden md:block absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#842b46]/[0.05] blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left w-full">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-[12px] font-bold tracking-[0.2em] uppercase mb-4"
            >
              <Link
                href="/school-franchise"
                className="text-[#dfae19] hover:text-lf-burgundy transition-colors"
              >
                Start a School
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-500">{city.city}</span>
            </nav>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-[48px] font-medium leading-tight mb-6 text-[#0a192f]">
              {before}
              {accent && (
                <span className="font-script text-lf-burgundy text-[40px] sm:text-[46px] md:text-[58px] relative inline-block -my-2 px-1">
                  {accent}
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
              )}
              {after}
            </h1>

            <div className="space-y-4 mb-8">
              {paragraphs(city.intro).map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] text-gray-600 leading-relaxed"
                >
                  <RichText text={p} />
                </p>
              ))}
            </div>

            <EnquiryCTAButton className="inline-flex items-center gap-2 bg-lf-burgundy text-white px-5 lg:px-8 py-2.5 lg:py-3.5 rounded-[16px] font-semibold hover:bg-lf-burgundy-hover transition-colors text-sm">
              {buttonText}
              <ChevronRight className="w-4 h-4" />
            </EnquiryCTAButton>
          </div>

          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[440px] md:max-w-[520px] mx-auto lg:mx-0 overflow-hidden">
              <Image
                src={image}
                alt={
                  city.heroImageAlt ||
                  `Start a Little Flower school in ${city.city}`
                }
                width={1115}
                height={1024}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
