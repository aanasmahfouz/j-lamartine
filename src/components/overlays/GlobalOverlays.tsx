"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, Mail, MessageSquare, ArrowUpRight, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { isRtl } from "@/i18n";
import { useStore } from "@/context/StoreContext";
import { BOUTIQUES } from "@/data/boutiques";
import { CartDrawer } from "./CartDrawer";
import { LanguageModal } from "./LanguageModal";
import { MobileMenuDrawer } from "./MobileMenuDrawer";

interface GlobalOverlaysProps {
  locale: Locale;
  dict: Dictionary;
}

export function GlobalOverlays({ locale, dict }: GlobalOverlaysProps) {
  const {
    isNewsletterOpen,
    setNewsletterOpen,
    isAccountOpen,
    setAccountOpen,
    wishlist,
    toast,
  } = useStore();

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(false);

  const rtl = isRtl(locale);
  const prefix = `/${locale}`;

  useEffect(() => {
    try {
      const seen = localStorage.getItem("jl-cookie-consent");
      if (!seen) setCookieVisible(true);
    } catch {
      // ignore
    }
  }, []);

  const dismissCookie = (accepted: boolean) => {
    try {
      localStorage.setItem("jl-cookie-consent", accepted ? "all" : "essential");
    } catch {
      // ignore
    }
    setCookieVisible(false);
  };

  return (
    <>
      <CartDrawer locale={locale} dict={dict} />
      <LanguageModal locale={locale} dict={dict} />
      <MobileMenuDrawer locale={locale} dict={dict} />

      {/* Newsletter Modal */}
      <AnimatePresence>
        {isNewsletterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setNewsletterOpen(false);
                setSubscribed(false);
              }}
              className="fixed inset-0 bg-black/50 z-[1220]"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-32px)] max-w-[480px] bg-white z-[1230] p-8 border border-[#e5e5e5] shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-[20px] font-normal tracking-[1px] text-[#262626]">
                  {dict.footer.newsletterTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setNewsletterOpen(false);
                    setSubscribed(false);
                  }}
                  aria-label={dict.header.closeMenu}
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#262626]" strokeWidth={1.4} />
                </button>
              </div>
              {subscribed ? (
                <p className="text-[14px] font-light text-[#3e6214] py-4">
                  {dict.footer.newsletterSuccess}
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) {
                      setSubscribed(true);
                      setEmail("");
                    }
                  }}
                  className="space-y-4"
                >
                  <p className="text-[14px] font-light text-[#6f6f6f]">
                    {dict.home.slide4.subtitle}
                  </p>
                  <div className="flex">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={dict.footer.newsletterPlaceholder}
                      className="flex-1 h-[50px] px-3.5 border border-[#262626] text-[14px] text-[#262626] placeholder:text-[#6f6f6f] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-[50px] px-6 bg-[#262626] text-white text-[12px] tracking-[1px] uppercase flex items-center gap-2 hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.4} />
                      <span>{dict.footer.newsletterConfirm}</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Personal Area Drawer */}
      <AnimatePresence>
        {isAccountOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAccountOpen(false)}
              className="fixed inset-0 bg-black/45 z-[1200]"
            />
            <motion.aside
              initial={{ x: rtl ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: rtl ? "-100%" : "100%" }}
              transition={{ duration: 0.28 }}
              className="fixed top-0 bottom-0 end-0 w-full max-w-[400px] bg-white z-[1210] p-8 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#e5e5e5] mb-7">
                  <h2 className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626]">
                    {dict.header.account}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setAccountOpen(false)}
                    aria-label={dict.header.closeMenu}
                    className="p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4 text-[#262626]" strokeWidth={1.4} />
                  </button>
                </div>

                <p className="text-[14px] font-light text-[#6f6f6f] mb-6 leading-relaxed">
                  {locale === "ar"
                    ? "تصفح قائمة مفضلتك، أو تواصل مع أحد فروع J.Lamartine الأربعة في مصر لخدمة التسوق الشخصي."
                    : "Access your saved wishlist or connect with one of our four J.Lamartine boutiques across Egypt for personal styling."}
                </p>

                <div className="space-y-3">
                  <Link
                    href={`${prefix}/wishlist`}
                    onClick={() => setAccountOpen(false)}
                    className="w-full h-[46px] bg-[#262626] text-white text-[12px] uppercase tracking-[2px] flex items-center justify-center gap-2 hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors"
                  >
                    <Heart className="w-4 h-4" strokeWidth={1.35} />
                    <span>
                      {dict.header.wishlist} ({wishlist.length})
                    </span>
                  </Link>
                  <Link
                    href={`${prefix}/boutiques`}
                    onClick={() => setAccountOpen(false)}
                    className="w-full h-[46px] border border-[#262626] text-[#262626] text-[12px] uppercase tracking-[2px] flex items-center justify-center hover:bg-[#f2f2f2] transition-colors"
                  >
                    {dict.header.boutiques}
                  </Link>
                  <Link
                    href={`${prefix}/contact`}
                    onClick={() => setAccountOpen(false)}
                    className="w-full h-[46px] border border-[#e5e5e5] text-[#262626] text-[12px] uppercase tracking-[2px] flex items-center justify-center hover:border-[#262626] transition-colors"
                  >
                    {dict.header.contactUs}
                  </Link>
                </div>
              </div>

              <p className="text-[11px] font-light text-[#989898]">
                {dict.footer.copyright}
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Floating Boutique Concierge Button — matches exact square white bottom-right widget from reference */}
      <div className="fixed bottom-5 end-5 z-[1140]">
        <AnimatePresence>
          {conciergeOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-[300px] bg-white border border-[#e5e5e5] shadow-[0_16px_40px_rgba(0,0,0,0.14)] p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-[13px] font-medium uppercase tracking-[1.4px] text-[#262626]">
                    {dict.concierge.title}
                  </h3>
                  <p className="text-[12px] font-light text-[#6f6f6f] mt-0.5">
                    {dict.concierge.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConciergeOpen(false)}
                  className="p-1 text-[#6f6f6f] hover:text-[#262626] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#f2f2f2]">
                {BOUTIQUES.slice(0, 2).map((b) => (
                  <a
                    key={b.id}
                    href={b.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-[#fafafa] hover:bg-[#f2f2f2] transition-colors"
                  >
                    <div>
                      <p className="text-[13px] font-normal text-[#262626]">
                        {b.name[locale]}
                      </p>
                      <p className="text-[11px] font-light text-[#6f6f6f]" dir="ltr">
                        {b.phone}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#262626]" strokeWidth={1.3} />
                  </a>
                ))}
              </div>
              <p className="text-[11px] font-light text-[#989898] mt-3">
                {dict.concierge.hours}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setConciergeOpen((prev) => !prev)}
          aria-label={dict.concierge.title}
          className="w-[46px] h-[46px] bg-white border border-[#e5e5e5] shadow-[0_4px_16px_rgba(0,0,0,0.12)] flex items-center justify-center text-[#262626] hover:bg-[#fafafa] transition-colors cursor-pointer"
        >
          {conciergeOpen ? (
            <X className="w-5 h-5" strokeWidth={1.3} />
          ) : (
            <MessageSquare className="w-5 h-5" strokeWidth={1.3} />
          )}
        </button>
      </div>

      {/* Subtle Monochrome Cookie Consent Bar — matches exact reference dialog styling */}
      <AnimatePresence>
        {cookieVisible && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-0 left-0 right-0 z-[1180] bg-white border-t border-[#e5e5e5] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] px-6 lg:px-14 py-5"
          >
            <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-[760px]">
                <h3 className="text-[14px] font-medium text-[#262626] mb-1">
                  {dict.cookie.title}
                </h3>
                <p className="text-[12px] font-light text-[#6f6f6f] leading-relaxed">
                  {dict.cookie.body}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => dismissCookie(false)}
                  className="px-4 py-2.5 text-[12px] font-light text-[#262626] underline underline-offset-4 hover:opacity-70 cursor-pointer"
                >
                  {dict.cookie.decline}
                </button>
                <button
                  type="button"
                  onClick={() => dismissCookie(true)}
                  className="px-6 py-2.5 bg-[#262626] text-white text-[11px] uppercase tracking-[1.8px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors cursor-pointer"
                >
                  {dict.cookie.accept}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monochrome Notification Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[1250] bg-[#262626] text-white px-6 py-3 text-[12px] tracking-[1px] shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
