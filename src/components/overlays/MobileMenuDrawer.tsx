"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { X, ChevronRight, Globe, MapPin, Headphones, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { isRtl, switchLocalePath } from "@/i18n";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "../layout/BrandLogo";

interface MobileMenuDrawerProps {
  locale: Locale;
  dict: Dictionary;
}

export function MobileMenuDrawer({ locale, dict }: MobileMenuDrawerProps) {
  const { isMobileMenuOpen, setMobileMenuOpen } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const rtl = isRtl(locale);
  const prefix = `/${locale}`;

  const links = [
    { label: dict.nav.newArrivals, href: `${prefix}/collections/new-arrivals` },
    { label: dict.nav.women, href: `${prefix}/collections/women` },
    { label: dict.nav.men, href: `${prefix}/collections/men` },
    { label: dict.nav.kids, href: `${prefix}/collections/kids` },
    { label: dict.nav.footwear, href: `${prefix}/collections/footwear` },
    { label: dict.nav.accessories, href: `${prefix}/collections/accessories` },
    { label: dict.nav.winterEdit, href: `${prefix}/collections/winter-edit` },
    { label: dict.nav.ourWorld, href: `${prefix}/our-world` },
  ];

  const handleToggleLang = (target: Locale) => {
    document.cookie = `jl-locale=${target}; path=/; max-age=31536000; SameSite=Lax`;
    setMobileMenuOpen(false);
    if (target !== locale) {
      router.push(switchLocalePath(pathname, target));
    }
  };

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/45 z-[1200]"
          />

          <motion.aside
            initial={{ x: rtl ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: rtl ? "100%" : "-100%" }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 bottom-0 start-0 w-[86vw] max-w-[360px] bg-white z-[1210] flex flex-col shadow-2xl"
          >
            <div className="h-[60px] px-5 border-b border-[#e5e5e5] flex items-center justify-between">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={dict.header.closeMenu}
                className="p-1.5 text-[#262626] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.3} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#f2f2f2]">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 flex items-center justify-between text-[13px] font-normal uppercase tracking-[1.6px] text-[#262626]"
                >
                  <span>{item.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#989898] ${rtl ? "rotate-180" : ""}`}
                    strokeWidth={1.3}
                  />
                </Link>
              ))}
            </nav>

            {/* Bottom Utilities & AR/EN Switch */}
            <div className="border-t border-[#e5e5e5] p-5 space-y-4 bg-[#fafafa]">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleLang("en")}
                  className={`py-2.5 text-[12px] border transition-colors cursor-pointer ${
                    locale === "en"
                      ? "bg-[#262626] text-white border-[#262626]"
                      : "bg-white text-[#262626] border-[#e5e5e5]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleLang("ar")}
                  className={`py-2.5 text-[12px] border transition-colors cursor-pointer ${
                    locale === "ar"
                      ? "bg-[#262626] text-white border-[#262626]"
                      : "bg-white text-[#262626] border-[#e5e5e5]"
                  }`}
                >
                  العربية
                </button>
              </div>

              <div className="flex items-center justify-between text-[12px] font-light text-[#6f6f6f] pt-1">
                <Link
                  href={`${prefix}/boutiques`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 hover:text-[#262626]"
                >
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.3} />
                  <span>{dict.header.boutiques}</span>
                </Link>
                <Link
                  href={`${prefix}/wishlist`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 hover:text-[#262626]"
                >
                  <Heart className="w-3.5 h-3.5" strokeWidth={1.3} />
                  <span>{dict.header.wishlist}</span>
                </Link>
                <Link
                  href={`${prefix}/contact`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 hover:text-[#262626]"
                >
                  <Headphones className="w-3.5 h-3.5" strokeWidth={1.3} />
                  <span>{dict.header.contactUs}</span>
                </Link>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#989898]">
                <Globe className="w-3.5 h-3.5" strokeWidth={1.2} />
                <span>Egypt · EGP</span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
