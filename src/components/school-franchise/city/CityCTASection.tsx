import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EnquiryCTAButton from "../EnquiryCTAButton";
import { sizedImage } from "@/lib/image";

const BUTTON_CLASS =
  "bg-lf-burgundy text-white pl-6 pr-2 py-2 rounded-full font-bold text-[15px] hover:bg-lf-burgundy-hover transition-all items-center justify-center gap-4 shadow-md hover:shadow-lg inline-flex w-max";

// Same card as the Start a School closing CTA, with the page's own heading and copy (city pages
// and blog posts). The button opens the Start a School enquiry form unless buttonHref is given.
export default function CityCTASection({
  heading,
  text,
  buttonText,
  buttonHref,
  contactEmail,
  bgImage,
}: {
  heading: string;
  text: string;
  buttonText: string;
  buttonHref?: string;
  contactEmail?: string;
  bgImage?: string;
}) {
  const buttonContent = (
    <>
      <span>{buttonText}</span>
      <span className="bg-white rounded-full p-1.5 flex items-center justify-center">
        <ArrowRight className="w-4 h-4 text-lf-burgundy" strokeWidth={3} />
      </span>
    </>
  );
  return (
    <section className="py-12 md:py-20 bg-[#fdfdfc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative lg:px-0">
        <div className="rounded-[40px] px-8 sm:px-12 lg:px-16 py-8 md:py-12 lg:py-16 overflow-hidden shadow-xl bg-[#fdf7ee]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10">
            <div className="md:col-span-6 flex flex-col items-start text-left">
              <h3 className="font-serif text-[30px] sm:text-[34px] lg:text-[38px] font-semibold text-[#3f5333] leading-[1.35] mb-4">
                {heading}
              </h3>
              <p className="text-[15px] text-gray-600 leading-relaxed mb-6">
                {text}
              </p>

              {buttonHref ? (
                <Link href={buttonHref} className={BUTTON_CLASS}>
                  {buttonContent}
                </Link>
              ) : (
                <EnquiryCTAButton className={BUTTON_CLASS}>
                  {buttonContent}
                </EnquiryCTAButton>
              )}

              {contactEmail && (
                <p className="mt-5 text-[14px] text-gray-600">
                  Or email us at{" "}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-semibold text-lf-burgundy hover:underline"
                  >
                    {contactEmail}
                  </a>
                </p>
              )}
            </div>

            {bgImage && (
              <div className="hidden md:col-span-6 md:flex justify-end">
                <img
                  loading="lazy"
                  decoding="async"
                  src={sizedImage(bgImage, 1000)}
                  alt="Build a school with Little Flower"
                  className="w-full absolute max-w-[95%] md:max-w-[60%] top-5 right-14 object-contain translate-x-4 lg:translate-x-12"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
