import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnquiryModalProvider from "@/components/school-franchise/EnquiryModalProvider";
import EnquiryFormSection from "@/components/school-franchise/EnquiryFormSection";
import StartSchoolFaqSection from "@/components/school-franchise/StartSchoolFaqSection";
import CityHeroSection from "@/components/school-franchise/city/CityHeroSection";
import CityContentSection from "@/components/school-franchise/city/CityContentSection";
import CityCTASection from "@/components/school-franchise/city/CityCTASection";
import OtherCitiesSection from "@/components/school-franchise/city/OtherCitiesSection";
import { plainText } from "@/components/school-franchise/city/RichText";
import JsonLd from "@/components/JsonLd";
import {
  franchiseCityPath,
  getFranchiseCities,
  getFranchiseCity,
  getPage,
  getSite,
  paragraphs,
  type FranchiseCity,
} from "@/lib/content";
import { absoluteUrl, faqSchema, parseCmsSchema, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ city: string }> };

// Cities added in the CMS after a deploy are rendered on first visit, then cached; deleted
// or unpublished cities return 404
export async function generateStaticParams() {
  return (await getFranchiseCities()).map((c) => ({ city: c.slug }));
}

// SEO fields come from CMS → Franchise Cities; empty fields fall back to the page content
function seoFor(city: FranchiseCity, siteTitle: string, defaultImage?: string) {
  const firstParagraph = plainText(paragraphs(city.intro)[0] ?? "");
  return {
    title: city.metaTitle || `${city.title} | ${siteTitle}`,
    description:
      city.metaDescription ||
      (firstParagraph.length > 160
        ? `${firstParagraph.slice(0, 157).trimEnd()}...`
        : firstParagraph),
    url: city.canonicalUrl || absoluteUrl(franchiseCityPath(city.slug)),
    image: city.ogImage || city.heroImage || defaultImage,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = await getFranchiseCity((await params).city);
  if (!city) return {};
  const [{ sections }, site] = await Promise.all([
    getPage("school-franchise"),
    getSite(),
  ]);
  const seo = seoFor(
    city,
    site.siteTitle,
    sections.StartSchoolHeroSection?.image,
  );
  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: city.targetKeywords
      ?.split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    alternates: { canonical: seo.url },
    robots: city.noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Little Flower Group of Schools",
      title: seo.title,
      description: seo.description,
      url: seo.url,
      images: seo.image ? [{ url: seo.image, alt: city.title }] : undefined,
    },
    twitter: {
      card: seo.image ? "summary_large_image" : "summary",
      title: seo.title,
      description: seo.description,
      images: seo.image ? [seo.image] : undefined,
    },
  };
}

export default async function FranchiseCityPage({ params }: Props) {
  const slug = (await params).city;
  const [city, cities, { sections: s }, site] = await Promise.all([
    getFranchiseCity(slug),
    getFranchiseCities(),
    getPage("school-franchise"),
    getSite(),
  ]);
  if (!city) notFound();

  // Shared franchise content (hero image, enquiry form, CTA button/image/email) comes from the
  // Start a School page in the CMS so every city page stays in step with it
  const hero = s.StartSchoolHeroSection;
  const finalCta = s.StartSchoolFinalCTASection;
  const seo = seoFor(city, site.siteTitle, hero?.image);

  const schemas = [
    {
      "@type": "WebPage",
      "@id": `${seo.url}#webpage`,
      url: seo.url,
      name: city.title,
      description: seo.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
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
          name: "Start a School",
          item: absoluteUrl("/school-franchise"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `School Franchise in ${city.city}`,
          item: seo.url,
        },
      ],
    },
    ...(city.faqs.length
      ? [faqSchema(city.faqs.map((f) => ({ q: f.q, a: plainText(f.a) })))]
      : []),
    ...parseCmsSchema(city.schema),
  ];

  return (
    <EnquiryModalProvider
      form={<EnquiryFormSection data={s.EnquiryFormSection} />}
    >
      <div className="min-h-screen bg-white font-sans text-gray-800">
        <JsonLd data={schemas} />
        <CityHeroSection
          city={city}
          image={city.heroImage || hero.image}
          buttonText={hero.buttonText}
        />
        {city.sections.length > 0 && (
          <CityContentSection sections={city.sections} />
        )}
        {(city.ctaHeading || city.ctaText) && (
          <CityCTASection
            heading={city.ctaHeading}
            text={city.ctaText}
            buttonText={finalCta.buttonText}
            contactEmail={finalCta.contactEmail}
            bgImage={finalCta.bgImage}
          />
        )}
        {city.faqs.length > 0 && (
          <StartSchoolFaqSection
            data={{
              tagline: "FAQs",
              headline: "Frequently Asked",
              scriptAccent: "Questions",
              description: `Common questions about opening a Little Flower school franchise in ${city.city}.`,
              faqs: city.faqs,
            }}
          />
        )}
        <OtherCitiesSection
          cities={cities.filter((c) => c.slug !== city.slug)}
        />
      </div>
    </EnquiryModalProvider>
  );
}
