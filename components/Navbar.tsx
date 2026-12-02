"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

const defaultSocialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
];

function NavSocialIcon({ id }: { id: string }) {
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21V12.75H16.25L16.67 9.5H13.5V7.42C13.5 6.48 13.76 5.84 15.11 5.84H16.78V2.93C16.49 2.89 15.5 2.8 14.34 2.8C11.93 2.8 10.28 4.27 10.28 6.97V9.5H7.5V12.75H10.28V21H13.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
  }
}

export default function Navbar() {
  const common = websiteData?.common;
  const headerData =
    websiteData?.categories?.LogisticsCargo?.sections?.Header?.variants
      ?.FreightHeader1;
  const showSocial =
    websiteData?.categories?.LogisticsCargo?.sections?.TopBar?.variants
      ?.FreightTopBar1?.showSocial ?? true;
  const socialLinks =
    common?.socialLinks && common.socialLinks.length > 0
      ? common.socialLinks
      : defaultSocialLinks;

  const navLinks = headerData?.navLinks ?? [];
  const [activeId, setActiveId] = useState<string>(navLinks[0]?.id ?? "home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const logoSrc = headerData?.logo || common?.logo || "/logo.png";
  const logoAlt = headerData?.homeAriaLabel || "Freightix home";
  const homeHref = headerData?.homeHref || "#home";
  const ctaLabel = headerData?.ctaButton?.label || "Contact";
  const ctaHref = headerData?.ctaButton?.href || "#contact";
  const ctaId = ctaHref.replace(/^#/, "") || "contact";
  const isCtaActive = activeId === ctaId;

  useEffect(() => {
    if (!navLinks.length) return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 180;
      const contactEl = document.getElementById(ctaId);

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveId(contactEl ? ctaId : navLinks[navLinks.length - 1]?.id || "home");
        return;
      }

      let currentId = navLinks[0].id;
      for (const item of navLinks) {
        const sectionId = item.id || item.href.replace(/^#/, "");
        const el = document.getElementById(sectionId);
        if (!el) continue;

        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= top) {
          currentId = item.id;
        }
      }

      if (contactEl) {
        const contactTop = contactEl.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= contactTop) {
          currentId = ctaId;
        }
      }

      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [navLinks, ctaId]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <a
          href={homeHref}
          aria-label={logoAlt}
          onClick={() => setActiveId("home")}
          className="inline-flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26A0D]"
        >
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-11 w-auto max-w-[220px] object-contain object-left sm:h-12 sm:max-w-[260px] lg:h-14 lg:max-w-[300px]"
          />
        </a>

        <nav className="hidden items-center gap-5 xl:flex xl:gap-7">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`whitespace-nowrap text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#F26A0D]"
                    : "text-[#0A1F44] hover:text-[#F26A0D]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={ctaHref}
            onClick={() => setActiveId(ctaId)}
            aria-current={isCtaActive ? "page" : undefined}
            className={`hidden items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-all sm:inline-flex ${
              isCtaActive
                ? "bg-[#0A1F44] ring-2 ring-[#E8740C] ring-offset-2"
                : "bg-[#E8740C] hover:opacity-95"
            }`}
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={headerData?.menuAriaLabel || "Toggle Menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0A1F44] transition-colors hover:border-[#F26A0D] hover:text-[#F26A0D] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 xl:hidden">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-2.5">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#FFF4EC] text-[#F26A0D]"
                      : "text-[#0A1F44] hover:bg-slate-50 hover:text-[#F26A0D]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={ctaHref}
              onClick={() => {
                setActiveId(ctaId);
                setMobileOpen(false);
              }}
              aria-current={isCtaActive ? "page" : undefined}
              className={`mt-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white transition-all sm:hidden ${
                isCtaActive
                  ? "bg-[#0A1F44] ring-2 ring-[#E8740C]"
                  : "bg-[#E8740C]"
              }`}
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            {showSocial && (
              <div className="mt-2 flex items-center justify-center gap-3 border-t border-slate-200 pt-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#062336] text-white transition-colors hover:bg-[#E8740C]"
                  >
                    <NavSocialIcon id={social.id} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}