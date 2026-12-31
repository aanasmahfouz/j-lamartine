"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Globe,
  Headphones,
  MapPin,
  Mail,
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "./BrandLogo";
import { MegaMenu, type NavKey } from "./MegaMenu";
import { SearchOverlay } from "../overlays/SearchOverlay";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
  /** "hero" is for Homepage (transparent gradient on slide 0, compact 47px white bar on slide > 0) */
  variant?: "hero" | "solid";
  /** Current active vertical slide on Homepage */
  activeSlide?: number;
}

export function Header({
  locale,
  dict,
  variant = "solid",
  activeSlide = 0,
}: HeaderProps) {
  const {
    cartCount,
    wishlist,
    setCartOpen,
    isSearchOpen,
    setSearchOpen,
    setLanguageOpen,
    setNewsletterOpen,
    setAccountOpen,
    setMobileMenuOpen,
    accessibilityMode,
    toggleAccessibility,
  } = useStore();

  const [hoveredNav, setHoveredNav] = useState<NavKey | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(177);
  const headerRef = useRef<HTMLElement>(null);

  // Scroll listener for solid internal pages
  useEffect(() => {
    if (variant !== "solid") return;
    const onScroll = () => {
      setIsScrolled(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  // Announcement ticker auto-advance every 5.2s
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % dict.announcements.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [dict.announcements.length]);

  const isCompact =
    (variant === "hero" && activeSlide > 0) ||
    (variant === "solid" && isScrolled);

  const isSurfaceWhite =
    variant === "solid" ||
    isCompact ||
    headerHovered ||
    hoveredNav !== null ||
    isSearchOpen;

  const isInverted = !isSurfaceWhite;

  // Measure header height for SearchOverlay offset
  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(Math.round(headerRef.current.getBoundingClientRect().height));
    }
  }, [isCompact, isSurfaceWhite, hoveredNav, isSearchOpen, headerHovered]);

  const prefix = `/${locale}`;
  const navItems: { key: NavKey; label: string; href: string }[] = [
    { key: "new-arrivals", label: dict.nav.newArrivals, href: `${prefix}/collections/new-arrivals` },
    { key: "women", label: dict.nav.women, href: `${prefix}/collections/women` },
    { key: "men", label: dict.nav.men, href: `${prefix}/collections/men` },
    { key: "kids", label: dict.nav.kids, href: `${prefix}/collections/kids` },
    { key: "footwear", label: dict.nav.footwear, href: `${prefix}/collections/footwear` },
    { key: "accessories", label: dict.nav.accessories, href: `${prefix}/collections/accessories` },
    { key: "winter-edit", label: dict.nav.winterEdit, href: `${prefix}/collections/winter-edit` },
    { key: "our-world", label: dict.nav.ourWorld, href: `${prefix}/our-world` },
  ];

  const currentAnnouncement = dict.announcements[announcementIdx];

  const handleAnnouncementNext = () =>
    setAnnouncementIdx((prev) => (prev + 1) % dict.announcements.length);
  const handleAnnouncementPrev = () =>
    setAnnouncementIdx(
      (prev) => (prev - 1 + dict.announcements.length) % dict.announcements.length
    );

  const showAnnouncementBar =
    (variant === "hero" && activeSlide === 0 && !hoveredNav) ||
    (variant === "hero" && isCompact && (headerHovered || isSearchOpen) && !hoveredNav);

  return (
    <>
      <header
        ref={headerRef}
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => {
          setHeaderHovered(false);
          setHoveredNav(null);
        }}
        className={`fixed top-0 left-0 right-0 z-[1101] transition-colors duration-200 ${
          isSurfaceWhite
            ? "bg-white text-[#262626]"
            : "jl-header-gradient text-white"
        }`}
      >
        {/* Top 34px Light Grey Accessibility Strip — matches exact reference #f2f2f2 34px */}
        {!isCompact && (
          <div className="w-full h-[34px] bg-[#f2f2f2] px-6 flex items-center justify-end">
            <button
              type="button"
              onClick={toggleAccessibility}
              className="text-[12px] font-normal leading-[18px] tracking-[0.6px] text-[#262626] hover:opacity-70 transition-opacity cursor-pointer"
            >
              {accessibilityMode
                ? dict.accessibility.disable
                : dict.accessibility.enable}
            </button>
          </div>
        )}

        {/* DESKTOP HEADER */}
        <div
          className={`hidden lg:block relative w-full transition-all duration-200 ${
            isCompact
              ? "h-[47px] border-b border-[#e5e5e5]"
              : `h-[142px] ${isSurfaceWhite ? "border-b border-[#e5e5e5]" : ""}`
          }`}
        >
          {isCompact ? (
            /* Exact Compact 47px Single-Row Header (Matches bc-slide2/3/4.png & bc-plp-scrolled.png) */
            <div className="h-full px-6 flex items-center justify-between">
              {/* Left 4 Icons */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setLanguageOpen(true)}
                  aria-label={dict.header.changeLanguage}
                  title={dict.header.changeLanguage}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <Globe className="w-4 h-4" strokeWidth={1.3} />
                </button>
                <Link
                  href={`${prefix}/contact`}
                  aria-label={dict.header.contactUs}
                  title={dict.header.contactUs}
                  className="hover:opacity-60 transition-opacity"
                >
                  <Headphones className="w-4 h-4" strokeWidth={1.3} />
                </Link>
                <Link
                  href={`${prefix}/boutiques`}
                  aria-label={dict.header.boutiques}
                  title={dict.header.boutiques}
                  className="hover:opacity-60 transition-opacity"
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.3} />
                </Link>
                <button
                  type="button"
                  onClick={() => setNewsletterOpen(true)}
                  aria-label={dict.header.newsletter}
                  title={dict.header.newsletter}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.3} />
                </button>
              </div>

              {/* Center Horizontal Nav */}
              <nav
                aria-label="Main navigation"
                className="flex items-center justify-center gap-6 xl:gap-8 h-full"
              >
                {navItems.map((item) => (
                  <div
                    key={item.key}
                    onMouseEnter={() => {
                      if (!isSearchOpen) setHoveredNav(item.key);
                    }}
                    className="h-full flex items-center"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setHoveredNav(null)}
                      data-active={hoveredNav === item.key ? "true" : "false"}
                      className={`jl-nav-underline h-full flex items-center text-[12px] font-normal uppercase ${
                        locale === "ar" ? "tracking-[0.02em]" : "tracking-[1.5px]"
                      } text-[#262626] whitespace-nowrap`}
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </nav>

              {/* Right 4 Icons */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setHoveredNav(null);
                    setSearchOpen(!isSearchOpen);
                  }}
                  aria-label={dict.header.search}
                  title={dict.header.search}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <Search className="w-4 h-4" strokeWidth={1.3} />
                </button>
                <Link
                  href={`${prefix}/wishlist`}
                  aria-label={dict.header.wishlist}
                  title={dict.header.wishlist}
                  className="relative hover:opacity-60 transition-opacity"
                >
                  <Heart className="w-4 h-4" strokeWidth={1.3} />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1.5 -end-1.5 w-3.5 h-3.5 rounded-full bg-[#262626] text-white text-[9px] flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
                <button
                  type="button"
                  onClick={() => setAccountOpen(true)}
                  aria-label={dict.header.account}
                  title={dict.header.account}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <User className="w-4 h-4" strokeWidth={1.3} />
                </button>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  aria-label={dict.header.cart}
                  title={dict.header.cart}
                  className="relative hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.3} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -end-1.5 w-3.5 h-3.5 rounded-full bg-[#262626] text-white text-[9px] flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Exact Expanded 142px Luxury Header (Matches bc-desktop-viewport.png & bc-plp.png) */
            <div className="h-full flex flex-col justify-between">
              {/* Top Utility Row + Centered Logo */}
              <div className="relative px-6 pt-4 flex items-start justify-between">
                {/* Left 4 Icons */}
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setLanguageOpen(true)}
                    aria-label={dict.header.changeLanguage}
                    title={dict.header.changeLanguage}
                    className="hover:opacity-65 transition-opacity cursor-pointer flex items-center gap-1.5"
                  >
                    <Globe className="w-4 h-4" strokeWidth={1.3} />
                  </button>
                  <Link
                    href={`${prefix}/contact`}
                    aria-label={dict.header.contactUs}
                    title={dict.header.contactUs}
                    className="hover:opacity-65 transition-opacity"
                  >
                    <Headphones className="w-4 h-4" strokeWidth={1.3} />
                  </Link>
                  <Link
                    href={`${prefix}/boutiques`}
                    aria-label={dict.header.boutiques}
                    title={dict.header.boutiques}
                    className="hover:opacity-65 transition-opacity"
                  >
                    <MapPin className="w-4 h-4" strokeWidth={1.3} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setNewsletterOpen(true)}
                    aria-label={dict.header.newsletter}
                    title={dict.header.newsletter}
                    className="hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    <Mail className="w-4 h-4" strokeWidth={1.3} />
                  </button>
                </div>

                {/* Centered 200x64 Crest + Wordmark */}
                <Link
                  href={prefix}
                  aria-label="J.Lamartine Home"
                  className="absolute left-1/2 -translate-x-1/2 top-4"
                >
                  <BrandLogo inverted={isInverted} />
                </Link>

                {/* Right 4 Icons */}
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setHoveredNav(null);
                      setSearchOpen(!isSearchOpen);
                    }}
                    aria-label={dict.header.search}
                    title={dict.header.search}
                    className="hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    <Search className="w-4 h-4" strokeWidth={1.3} />
                  </button>
                  <Link
                    href={`${prefix}/wishlist`}
                    aria-label={dict.header.wishlist}
                    title={dict.header.wishlist}
                    className="relative hover:opacity-65 transition-opacity"
                  >
                    <Heart className="w-4 h-4" strokeWidth={1.3} />
                    {wishlist.length > 0 && (
                      <span
                        className={`absolute -top-1.5 -end-1.5 w-3.5 h-3.5 rounded-full text-[9px] flex items-center justify-center ${
                          isInverted
                            ? "bg-white text-[#262626]"
                            : "bg-[#262626] text-white"
                        }`}
                      >
                        {wishlist.length}
                      </span>
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setAccountOpen(true)}
                    aria-label={dict.header.account}
                    title={dict.header.account}
                    className="hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    <User className="w-4 h-4" strokeWidth={1.3} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    aria-label={dict.header.cart}
                    title={dict.header.cart}
                    className="relative hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.3} />
                    {cartCount > 0 && (
                      <span
                        className={`absolute -top-1.5 -end-1.5 w-3.5 h-3.5 rounded-full text-[9px] flex items-center justify-center ${
                          isInverted
                            ? "bg-white text-[#262626]"
                            : "bg-[#262626] text-white"
                        }`}
                      >
                        {cartCount}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Centered 46px Navigation Bar */}
              <nav
                aria-label="Main navigation"
                className="h-[46px] flex items-center justify-center gap-7 xl:gap-9"
              >
                {navItems.map((item) => (
                  <div
                    key={item.key}
                    onMouseEnter={() => {
                      if (!isSearchOpen) setHoveredNav(item.key);
                    }}
                    className="h-full flex items-center"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setHoveredNav(null)}
                      data-active={hoveredNav === item.key ? "true" : "false"}
                      className={`jl-nav-underline h-full flex items-center text-[12px] font-normal uppercase ${
                        locale === "ar" ? "tracking-[0.02em]" : "tracking-[1.6px]"
                      } whitespace-nowrap`}
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </nav>
            </div>
          )}
        </div>

        {/* MOBILE HEADER (< 1024px) */}
        <div
          className={`flex lg:hidden items-center justify-between px-4 h-[58px] ${
            isSurfaceWhite ? "border-b border-[#e5e5e5]" : ""
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={dict.header.openMenu}
              className="p-1 cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={() => setLanguageOpen(true)}
              aria-label={dict.header.changeLanguage}
              className="text-[11px] uppercase tracking-[1px] font-medium px-1.5 py-0.5 border border-current/30 cursor-pointer"
            >
              {locale === "en" ? "AR" : "EN"}
            </button>
          </div>

          <Link href={prefix} aria-label="J.Lamartine Home">
            <BrandLogo inverted={isInverted} compact />
          </Link>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setSearchOpen(!isSearchOpen)}
              aria-label={dict.header.search}
              className="p-1 cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={dict.header.cart}
              className="relative p-1 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.3} />
              {cartCount > 0 && (
                <span
                  className={`absolute -top-0.5 -end-1 w-3.5 h-3.5 rounded-full text-[9px] flex items-center justify-center ${
                    isInverted
                      ? "bg-white text-[#262626]"
                      : "bg-[#262626] text-white"
                  }`}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Exact Reference Fading Announcement Bar (53px) */}
        {showAnnouncementBar && (
          <div
            className={`w-full h-[46px] lg:h-[52px] px-4 flex items-center justify-center transition-colors duration-200 ${
              isSurfaceWhite
                ? "bg-white text-[#262626] border-b border-[#e5e5e5]"
                : "bg-transparent text-white"
            }`}
          >
            <div className="w-full max-w-[792px] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleAnnouncementPrev}
                aria-label={dict.header.previousMessage}
                className="p-1 hover:opacity-65 transition-opacity cursor-pointer shrink-0"
              >
                <ChevronLeft
                  className={`w-4 h-4 ${locale === "ar" ? "rotate-180" : ""}`}
                  strokeWidth={1.3}
                />
              </button>

              <p
                key={announcementIdx}
                className="text-[12px] lg:text-[14px] font-light tracking-[0.5px] text-center truncate transition-opacity duration-300"
              >
                {currentAnnouncement.prefix}
                {currentAnnouncement.linkHref === "#newsletter" ? (
                  <button
                    type="button"
                    onClick={() => setNewsletterOpen(true)}
                    className="underline underline-offset-4 hover:opacity-75 cursor-pointer"
                  >
                    {currentAnnouncement.linkText}
                  </button>
                ) : (
                  <Link
                    href={`${prefix}${currentAnnouncement.linkHref}`}
                    className="underline underline-offset-4 hover:opacity-75"
                  >
                    {currentAnnouncement.linkText}
                  </Link>
                )}
                {currentAnnouncement.suffix}
              </p>

              <button
                type="button"
                onClick={handleAnnouncementNext}
                aria-label={dict.header.nextMessage}
                className="p-1 hover:opacity-65 transition-opacity cursor-pointer shrink-0"
              >
                <ChevronRight
                  className={`w-4 h-4 ${locale === "ar" ? "rotate-180" : ""}`}
                  strokeWidth={1.3}
                />
              </button>
            </div>
          </div>
        )}

        {/* Mega Menu Panel */}
        <AnimatePresence>
          {hoveredNav && !isSearchOpen && (
            <MegaMenu
              activeNav={hoveredNav}
              locale={locale}
              dict={dict}
              onClose={() => setHoveredNav(null)}
            />
          )}
        </AnimatePresence>
      </header>

      {/* Full-Width Search Overlay */}
      <SearchOverlay locale={locale} dict={dict} topOffset={headerHeight} />
    </>
  );
}
