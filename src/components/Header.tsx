"use client";
import Link from "next/link";
import Image from "next/image";
import {
  Home,
  BookOpen,
  Building,
  Menu,
  X,
  ChevronDown,
  Backpack,
  GraduationCap,
  Phone,
  Newspaper,
  School,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import type { NavLink as CmsNavLink } from "@/lib/content";
import { sizedImage } from "@/lib/image";

type SchoolItem = { label: string; href: string; img: string };
type PageItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
};
type NavLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  schools?: SchoolItem[];
  pages?: PageItem[];
};

// Icons are part of the design, so they stay here and are matched to CMS links by URL
const iconFor: Record<string, LucideIcon> = {
  "/about": Home,
  "/academics": BookOpen,
  "/experience": Backpack,
  "/news-&-events": Newspaper,
  "/admissions": GraduationCap,
  "/our-school": Building,
  "/contact": Phone,
  "/school-franchise": School,
};

// City franchise pages share one icon
const iconForUrl = (url: string, fallback: LucideIcon) =>
  iconFor[url] ?? (url.startsWith("/school-franchise/") ? MapPin : fallback);

// Turns the flat CMS link list into the menu: dropdown items with images render as the
// schools grid, the rest as the described page list
function buildMenu(links: CmsNavLink[]): NavLink[] {
  const childrenOf = (id: string) => links.filter((l) => l.parent === id);
  return links
    .filter(
      (l) => (!l.parent || l.parent === "-") && l.type !== "Action Button",
    )
    .map((l) => {
      const children = childrenOf(l.id);
      const item: NavLink = {
        label: l.label,
        href: l.url,
        icon: iconForUrl(l.url, Home),
      };
      if (children.some((c) => c.image)) {
        item.schools = children.map((c) => ({
          label: c.label,
          href: c.url,
          img: sizedImage(c.image, 320),
        }));
      } else if (children.length) {
        item.pages = children.map((c) => ({
          label: c.label,
          href: c.url,
          icon: iconForUrl(c.url, BookOpen),
          description: c.description ?? "",
        }));
      }
      return item;
    });
}

type HeaderProps = {
  links: CmsNavLink[];
  logo: string;
  mobileLogo: string;
  brandTitle: string;
};

export default function Header({
  links,
  logo,
  mobileLogo,
  brandTitle,
}: HeaderProps) {
  const navLinks = buildMenu(links);
  const action = links.find((l) => l.type === "Action Button");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Label of the dropdown expanded in the mobile drawer, if any
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`w-full fixed left-0 z-50 px-4 sm:px-6 xl:px-0 transition-all duration-300 ${
          scrolled ? "top-3" : "top-1"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-3 sm:px-4 lg:px-0 rounded-2xl border transition-all duration-300 ${
            scrolled
              ? "bg-white/95 lg:px-3 lg:backdrop-blur-md border-gray-100 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.2)]"
              : "bg-transparent border-transparent"
          }`}
        >
          <div className="flex justify-between items-center h-[70px] md:h-[85px]">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <Image
                src={logo}
                alt="Little Flower Group of Schools"
                width={1525}
                height={448}
                priority
                className="object-contain h-[54px] md:h-[70px] w-auto"
              />
            </Link>

            <nav className="hidden lg:flex space-x-4 items-end">
              {navLinks.map(({ label, href, icon: Icon, schools, pages }) => (
                <div key={label} className="relative group">
                  <Link
                    href={href}
                    className="flex flex-col items-center text-[#0a192f] py-1 px-2"
                  >
                    <div className="relative">
                      <Icon
                        className="w-6 h-6 mb-1 text-lf-olive group-hover:scale-110 group-hover:text-lf-burgundy transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative z-10"
                        strokeWidth={1.5}
                      />
                      <div className="absolute inset-0 bg-lf-burgundy/20 rounded-full scale-0 group-hover:scale-[1.7] blur-md transition-all duration-500 opacity-0 group-hover:opacity-100 z-0" />
                    </div>
                    <span className="text-[13px] font-bold whitespace-nowrap flex items-center gap-1 group-hover:text-lf-burgundy transition-colors duration-300 relative">
                      {label}
                      {(schools || pages) && (
                        <ChevronDown className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-180" />
                      )}
                    </span>
                  </Link>

                  {pages && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[340px] bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top group-hover:translate-y-0 translate-y-2 p-2 z-[100]">
                      {pages.map(
                        ({
                          label: pageLabel,
                          href: pageHref,
                          icon: PageIcon,
                          description,
                        }) => (
                          <Link
                            key={pageHref}
                            href={pageHref}
                            className="group/item flex items-center gap-3 rounded-xl p-3 hover:bg-[#fdf7ee] transition-colors"
                          >
                            <span className="w-10 h-10 rounded-full bg-[#edf1e8] group-hover/item:bg-[#fbeef2] flex items-center justify-center shrink-0 transition-colors">
                              <PageIcon
                                className="w-5 h-5 text-lf-olive group-hover/item:text-lf-burgundy transition-colors"
                                strokeWidth={1.75}
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[13.5px] font-bold text-[#0a192f] group-hover/item:text-lf-burgundy transition-colors">
                                {pageLabel}
                              </span>
                              <span className="block text-[12px] text-gray-500 leading-snug">
                                {description}
                              </span>
                            </span>
                          </Link>
                        ),
                      )}
                    </div>
                  )}

                  {schools && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[540px] bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top group-hover:translate-y-0 translate-y-2 p-4 z-[100]">
                      <div className="grid grid-cols-3 gap-3.5">
                        {schools.map((item, idx) => (
                          <Link
                            key={idx}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/item block rounded-lg overflow-hidden hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 pb-2"
                          >
                            <div className="h-20 w-full overflow-hidden mb-2 rounded-t-lg">
                              <img
                                loading="lazy"
                                decoding="async"
                                src={item.img}
                                alt={item.label}
                                className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <span className="px-2.5 block text-[12px] font-bold text-[#0a192f] group-hover/item:text-lf-burgundy transition-colors truncate">
                              {item.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              {action && (
                <Link
                  href={action.url}
                  className="hidden md:block whitespace-nowrap bg-lf-burgundy text-white px-5 lg:px-8 py-2.5 lg:py-3.5 rounded-[16px] font-semibold text-sm hover:bg-lf-burgundy-hover transition-colors"
                >
                  {action.label}
                </Link>
              )}
              <button
                className="lg:hidden text-gray-700 hover:text-[#0a192f] p-2"
                onClick={() => {
                  setMobileExpanded(null);
                  setMobileOpen(true);
                }}
              >
                <Menu className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer */}
          <div className="relative ml-auto w-[280px] h-full bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <Link
                href="/"
                className="flex items-center gap-2"
                onClick={() => setMobileOpen(false)}
              >
                <Image
                  src={mobileLogo}
                  alt="Little Flower Group of Schools"
                  width={44}
                  height={44}
                  className="object-contain"
                />
                <span className="text-lf-burgundy font-serif text-[18px] font-semibold">
                  {brandTitle}
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1 text-gray-500 hover:text-gray-800"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain py-4 px-2"
            >
              {navLinks.map(({ label, href, icon: Icon, schools, pages }) => {
                const expanded = mobileExpanded === label;
                return (
                  <div key={label}>
                    <div className="flex items-center rounded-[12px] hover:bg-gray-50 transition-colors">
                      <Link
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 flex items-center gap-4 px-4 py-3.5 text-[#0a192f] font-semibold text-[15px]"
                      >
                        <Icon
                          className="w-5 h-5 text-lf-olive shrink-0"
                          strokeWidth={1.5}
                        />
                        {label}
                      </Link>
                      {(schools || pages) && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(expanded ? null : label)
                          }
                          aria-expanded={expanded}
                          aria-label={`${expanded ? "Collapse" : "Expand"} ${label}`}
                          className="p-3.5 mr-1 text-gray-400 hover:text-[#0a192f] transition-colors"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>

                    {pages && expanded && (
                      <div className="ml-12 mt-1 mb-2 flex flex-col gap-1 border-l-2 border-gray-100 pl-4">
                        {pages.map(
                          ({
                            label: pageLabel,
                            href: pageHref,
                            icon: PageIcon,
                          }) => (
                            <Link
                              key={pageHref}
                              href={pageHref}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 py-2 hover:bg-gray-50 rounded-lg transition-colors group/mob"
                            >
                              <PageIcon
                                className="w-4 h-4 text-lf-olive shrink-0"
                                strokeWidth={1.75}
                              />
                              <span className="text-[13.5px] font-semibold text-[#0a192f] group-hover/mob:text-lf-burgundy transition-colors">
                                {pageLabel}
                              </span>
                            </Link>
                          ),
                        )}
                      </div>
                    )}

                    {schools && expanded && (
                      <div className="ml-12 mt-1 mb-2 flex flex-col gap-2 border-l-2 border-gray-100 pl-4">
                        {schools.map((item, idx) => (
                          <Link
                            key={idx}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 py-2 hover:bg-gray-50 rounded-lg transition-colors group/mob"
                          >
                            <img
                              loading="lazy"
                              decoding="async"
                              src={item.img}
                              alt={item.label}
                              className="w-10 h-10 rounded-md object-cover flex-shrink-0"
                            />
                            <span className="text-[13px] font-semibold text-[#0a192f] group-hover/mob:text-lf-burgundy transition-colors truncate">
                              {item.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {action && (
              <div className="p-5 border-t border-gray-100">
                <Link
                  href={action.url}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center bg-lf-burgundy text-white px-6 py-3 rounded-[16px] font-semibold text-sm hover:bg-lf-burgundy-hover transition-colors"
                >
                  {action.label}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
