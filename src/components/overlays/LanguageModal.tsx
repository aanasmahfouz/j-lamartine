"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { X, Globe, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { switchLocalePath } from "@/i18n";
import { useStore } from "@/context/StoreContext";

interface LanguageModalProps {
  locale: Locale;
  dict: Dictionary;
}

export function LanguageModal({ locale, dict }: LanguageModalProps) {
  const { isLanguageOpen, setLanguageOpen } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (target: Locale) => {
    document.cookie = `jl-locale=${target}; path=/; max-age=31536000; SameSite=Lax`;
    setLanguageOpen(false);
    if (target !== locale) {
      const nextUrl = switchLocalePath(pathname, target);
      router.push(nextUrl);
    }
  };

  return (
    <AnimatePresence>
      {isLanguageOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLanguageOpen(false)}
            className="fixed inset-0 bg-black/50 z-[1220]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-32px)] max-w-[460px] bg-white z-[1230] p-8 shadow-2xl border border-[#e5e5e5]"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 text-[#6f6f6f] mb-1">
                  <Globe className="w-4 h-4" strokeWidth={1.3} />
                  <span className="text-[11px] uppercase tracking-[1.8px]">
                    {dict.languageModal.title}
                  </span>
                </div>
                <p className="text-[14px] font-light text-[#6f6f6f]">
                  {dict.languageModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLanguageOpen(false)}
                aria-label={dict.header.closeMenu}
                className="p-1 text-[#262626] hover:opacity-60 cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.4} />
              </button>
            </div>

            <p className="text-[12px] uppercase tracking-[1.6px] text-[#262626] mb-4">
              {dict.languageModal.chooseLanguage}
            </p>

            {/* STRICTLY ONLY ENGLISH AND ARABIC AS REQUESTED */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => handleSwitch("en")}
                className={`w-full p-4 border text-start flex items-center justify-between transition-colors cursor-pointer ${
                  locale === "en"
                    ? "border-[#262626] bg-[#fafafa]"
                    : "border-[#e5e5e5] hover:border-[#262626]"
                }`}
              >
                <div>
                  <p className="text-[15px] font-normal text-[#262626]">
                    {dict.languageModal.english}
                  </p>
                  <p className="text-[12px] font-light text-[#6f6f6f] mt-0.5">
                    {dict.languageModal.englishSub}
                  </p>
                </div>
                {locale === "en" && (
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[1.2px] text-[#262626]">
                    <Check className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSwitch("ar")}
                className={`w-full p-4 border text-start flex items-center justify-between transition-colors cursor-pointer ${
                  locale === "ar"
                    ? "border-[#262626] bg-[#fafafa]"
                    : "border-[#e5e5e5] hover:border-[#262626]"
                }`}
              >
                <div>
                  <p className="text-[15px] font-normal text-[#262626]">
                    {dict.languageModal.arabic}
                  </p>
                  <p className="text-[12px] font-light text-[#6f6f6f] mt-0.5">
                    {dict.languageModal.arabicSub}
                  </p>
                </div>
                {locale === "ar" && (
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[1.2px] text-[#262626]">
                    <Check className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
