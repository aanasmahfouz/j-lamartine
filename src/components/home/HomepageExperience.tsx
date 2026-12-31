"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative, Mousewheel, Pagination, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Search, ChevronDown } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { HERO_MEDIA } from "@/data/catalog";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";
import { useStore } from "@/context/StoreContext";

interface HomepageExperienceProps {
  locale: Locale;
  dict: Dictionary;
}

export function HomepageExperience({ locale, dict }: HomepageExperienceProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [exploreQuery, setExploreQuery] = useState("");
  const swiperRef = useRef<SwiperInstance | null>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { setSearchOpen } = useStore();

  const prefix = `/${locale}`;
  const h = dict.home;

  const handleExploreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = exploreQuery.trim().toLowerCase();
    if (!q) {
      setSearchOpen(true);
      return;
    }
    if (q.includes("men") || q.includes("رجال") || q.includes("بدل")) {
      router.push(`${prefix}/collections/men`);
    } else if (q.includes("kid") || q.includes("أطفال") || q.includes("اطفال")) {
      router.push(`${prefix}/collections/kids`);
    } else if (q.includes("boot") || q.includes("shoe") || q.includes("حذاء") || q.includes("بوت")) {
      router.push(`${prefix}/collections/footwear`);
    } else if (q.includes("bag") || q.includes("شنط") || q.includes("حقيب") || q.includes("نظار")) {
      router.push(`${prefix}/collections/accessories`);
    } else {
      router.push(`${prefix}/collections/women`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        locale={locale}
        dict={dict}
        variant="hero"
        activeSlide={activeSlide}
      />

      {/* Exact Full-Viewport Vertical Creative-Effect Swiper matching shop.brunellocucinelli.com/en-eg */}
      <main
        id="main-content"
        className="relative w-full h-[calc(100dvh-34px)] mt-[34px] overflow-hidden bg-[#181818]"
      >
        <Swiper
          onSwiper={(sw) => {
            swiperRef.current = sw;
          }}
          onSlideChange={(sw) => setActiveSlide(sw.activeIndex)}
          modules={[EffectCreative, Mousewheel, Pagination, Keyboard]}
          direction="vertical"
          effect="creative"
          speed={600}
          slidesPerView={1}
          watchSlidesProgress
          mousewheel={{
            forceToAxis: true,
            sensitivity: 1,
            thresholdDelta: 25,
            thresholdTime: 300,
            releaseOnEdges: true,
          }}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          creativeEffect={{
            limitProgress: 2,
            perspective: true,
            shadowPerProgress: false,
            prev: {
              translate: [0, "-24%", 0],
              rotate: [0, 0, 0],
              opacity: 0.92,
              scale: 1,
            },
            next: {
              translate: [0, "100%", 0],
              rotate: [0, 0, 0],
              opacity: 1,
              scale: 1,
            },
          }}
          className="jl-home-swiper w-full h-full"
        >
          {/* SLIDE 0: WINTER EDIT CAPSULE HERO */}
          <SwiperSlide className="relative w-full h-full overflow-hidden">
            <img
              src={HERO_MEDIA.slide1}
              alt={h.slide1.title}
              className={`w-full h-full object-cover object-center transition-transform duration-[1400ms] ease-out ${
                activeSlide === 0 ? "scale-100" : "scale-105"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/40" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
              <h2 className="text-[28px] font-light leading-[32px] tracking-[0.56px] text-white">
                {h.slide1.title}
              </h2>
              <p className="text-[16px] font-light leading-[20px] tracking-[0.8px] text-white/95 mt-2.5">
                {h.slide1.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-7 sm:gap-10">
                <Link
                  href={`${prefix}/collections/women`}
                  className="jl-hero-link"
                >
                  {h.slide1.ctaPrimary}
                </Link>
                <Link
                  href={`${prefix}/collections/men`}
                  className="jl-hero-link"
                >
                  {h.slide1.ctaSecondary}
                </Link>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 1: SYMPHONY OF ELEGANCE CAMPAIGN */}
          <SwiperSlide className="relative w-full h-full overflow-hidden">
            <img
              src={HERO_MEDIA.slide2}
              alt={h.slide2.title}
              className={`w-full h-full object-cover object-center transition-transform duration-[1600ms] ease-out ${
                activeSlide === 1 ? "scale-[1.03]" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/45" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 className="text-[28px] font-light leading-[32px] tracking-[0.56px] text-white">
                {h.slide2.title}
              </h2>
              <p className="text-[16px] font-light leading-[20px] tracking-[0.8px] text-white/95 mt-2.5">
                {h.slide2.subtitle}
              </p>
              <div className="mt-7">
                <Link href={`${prefix}/our-world`} className="jl-hero-link">
                  {h.slide2.cta}
                </Link>
              </div>
            </div>

            {/* Bottom Scroll-Down Button matching reference f1e74 */}
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Scroll to next section"
              className="absolute bottom-7 left-1/2 -translate-x-1/2 w-[50px] h-[50px] flex items-center justify-center text-white/85 hover:text-white transition-all hover:translate-y-1 cursor-pointer"
            >
              <ChevronDown className="w-6 h-6" strokeWidth={1.15} />
            </button>
          </SwiperSlide>

          {/* SLIDE 2: SPLIT 50/50 EDITORIAL NEW ARRIVALS (Matches bc-slide3.png pixel-for-pixel) */}
          <SwiperSlide className="relative w-full h-full bg-white">
            <div className="w-full h-full pt-[47px] pb-[16px] lg:pt-[58px] lg:pb-[22px] bg-white">
              <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Left Panel — MEN'S NEW ARRIVALS */}
                <Link
                  href={`${prefix}/collections/men`}
                  className="group relative w-full h-full overflow-hidden block bg-[#262626]"
                >
                  <img
                    src={HERO_MEDIA.slide3Men}
                    alt={h.slide3.leftLabel}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/22 group-hover:bg-black/30 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center px-6">
                    <span className="jl-hero-link">{h.slide3.leftLabel}</span>
                  </div>
                </Link>

                {/* Right Panel — WOMEN'S NEW ARRIVALS */}
                <Link
                  href={`${prefix}/collections/women`}
                  className="group relative w-full h-full overflow-hidden block bg-[#262626]"
                >
                  <img
                    src={HERO_MEDIA.slide3Women}
                    alt={h.slide3.rightLabel}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/22 group-hover:bg-black/30 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center px-6">
                    <span className="jl-hero-link">{h.slide3.rightLabel}</span>
                  </div>
                </Link>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 3: EXPLORE THE COLLECTION FULL-BLEED SEARCH BANNER (Matches bc-slide4.png pixel-for-pixel) */}
          <SwiperSlide className="relative w-full h-full overflow-hidden">
            <img
              src={HERO_MEDIA.slide4Explore}
              alt={h.slide4.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/42" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2
                className={`text-[16px] font-normal leading-[20px] uppercase text-white ${
                  locale === "ar" ? "tracking-[0.04em]" : "tracking-[3.2px]"
                }`}
              >
                {h.slide4.title}
              </h2>
              <p className="text-[16px] font-light leading-[20px] tracking-[0.8px] text-white/95 mt-3">
                {h.slide4.subtitle}
              </p>

              {/* Exact 487px x 53px Bottom-Bordered Transparent Search Bar */}
              <form
                onSubmit={handleExploreSubmit}
                className="mt-10 w-full max-w-[487px]"
              >
                <div className="relative flex items-center h-[53px] border-b border-white">
                  <button
                    type="submit"
                    aria-label={dict.header.search}
                    className="text-white pe-4 cursor-pointer"
                  >
                    <Search className="w-[22px] h-[22px]" strokeWidth={1.3} />
                  </button>
                  <input
                    type="text"
                    value={exploreQuery}
                    onChange={(e) => setExploreQuery(e.target.value)}
                    onFocus={() => setSearchOpen(true)}
                    placeholder={h.slide4.placeholder}
                    className="w-full h-full bg-transparent text-[18px] font-normal leading-[24px] tracking-[0.9px] text-white placeholder:text-white/90 focus:outline-none"
                  />
                </div>
              </form>
            </div>

            {/* Subtle scroll-to-footer button */}
            <button
              type="button"
              onClick={() =>
                footerRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="Scroll to footer"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-white/75 hover:text-white transition-all hover:translate-y-1 cursor-pointer"
            >
              <ChevronDown className="w-5 h-5" strokeWidth={1.2} />
            </button>
          </SwiperSlide>
        </Swiper>
      </main>

      {/* Crisp White Luxury Footer Directly Below Vertical Swiper (Matches bc-desktop-full.png) */}
      <div ref={footerRef}>
        <Footer locale={locale} dict={dict} />
      </div>
    </div>
  );
}
