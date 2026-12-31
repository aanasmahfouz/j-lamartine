"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Globe } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { BRAND_SOCIALS } from "@/data/boutiques";
import { useStore } from "@/context/StoreContext";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const { setLanguageOpen, toggleAccessibility } = useStore();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const prefix = `/${locale}`;
  const f = dict.footer;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-white text-[#262626] border-t border-[#f2f2f2]">
      {/* Exact 1216px centered inner grid from reference (x=112 on 1440px) */}
      <div className="max-w-[1216px] mx-auto px-6 xl:px-0 pt-[41px] pb-[56px]">
        {/* Newsletter Block */}
        <div id="newsletter" className="mb-[60px]">
          <h2 className="text-[20px] font-normal leading-[26px] tracking-[1px] text-[#262626] mb-6">
            {f.newsletterTitle}
          </h2>
          {submitted ? (
            <p className="text-[14px] font-light text-[#3e6214] py-3">
              {f.newsletterSuccess}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-[460px]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={f.newsletterPlaceholder}
                aria-label={f.newsletterTitle}
                className="w-full sm:w-[284px] h-[54px] px-3 border border-[#262626] bg-transparent text-[16px] font-normal text-[#262626] placeholder:text-[#6f6f6f] rounded-none focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-[176px] h-[54px] bg-[#262626] text-white text-[12px] font-normal leading-[14.4px] tracking-[1px] uppercase flex items-center justify-center gap-2 hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors duration-200 cursor-pointer shrink-0"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.4} />
                <span>{f.newsletterConfirm}</span>
              </button>
            </form>
          )}
        </div>

        {/* 4-Column Footer Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Customer Care */}
          <div>
            <h2 className="text-[16px] font-medium leading-[20px] tracking-[0.8px] text-[#262626] mb-6">
              {f.customerCare}
            </h2>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`${prefix}/our-world`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.exclusiveServices}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/our-world`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.megaStore}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/faq#returns`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.ordersReturns}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/size-guide`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.sizeGuide}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/faq#shipping`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.shipment}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/contact`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.contactUs}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/boutiques`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.boutiqueLocator}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/wishlist`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.wishlist}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/faq`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.faq}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Our World / Philosophy */}
          <div>
            <h2 className="text-[16px] font-medium leading-[20px] tracking-[0.8px] text-[#262626] mb-6">
              {f.philosophy}
            </h2>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`${prefix}/our-world`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.story}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/collections/women`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.womenWorld}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/collections/men`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.menWorld}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/collections/kids`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.kidsWorld}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: General Information */}
          <div>
            <h2 className="text-[16px] font-medium leading-[20px] tracking-[0.8px] text-[#262626] mb-6">
              {f.generalInfo}
            </h2>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`${prefix}/faq#privacy`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`${prefix}/faq#cookies`}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.cookiePolicy}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={toggleAccessibility}
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity cursor-pointer"
                >
                  {f.links.accessibility}
                </button>
              </li>
              <li>
                <a
                  href={BRAND_SOCIALS.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] font-light leading-[17px] tracking-[0.7px] text-[#262626] hover:opacity-60 transition-opacity"
                >
                  {f.links.linktree}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow us on */}
          <div>
            <h2 className="text-[16px] font-medium leading-[20px] tracking-[0.8px] text-[#262626] mb-6">
              {f.followUs}
            </h2>
            <div className="flex flex-wrap items-center gap-5 mb-8">
              {/* Instagram */}
              <a
                href={BRAND_SOCIALS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="J.Lamartine Instagram"
                className="text-[#262626] hover:opacity-60 transition-opacity"
              >
                <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href={BRAND_SOCIALS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="J.Lamartine Facebook"
                className="text-[#262626] hover:opacity-60 transition-opacity"
              >
                <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href={BRAND_SOCIALS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="J.Lamartine TikTok"
                className="text-[#262626] hover:opacity-60 transition-opacity"
              >
                <svg className="w-[21px] h-[21px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              {/* Linktree */}
              <a
                href={BRAND_SOCIALS.linktree}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="J.Lamartine Linktree"
                className="text-[#262626] hover:opacity-60 transition-opacity"
              >
                <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.953 15.066l-.038-4.035-3.4 2.975L3 12.16l3.924-3.368L3.11 5.475l1.46-1.894 3.383 3.01.038-4.59h2.418l.038 4.59 3.382-3.01 1.46 1.894-3.813 3.317L15.4 12.16l-1.515 1.846-3.4-2.975-.038 4.035H7.953zm0 2.094h2.494V22H7.953v-4.84z" />
                </svg>
              </a>
            </div>

            {/* Bilingual EN / AR Quick Selector Button */}
            <button
              type="button"
              onClick={() => setLanguageOpen(true)}
              className="inline-flex items-center gap-2 text-[13px] font-light text-[#262626] border-b border-[#e5e5e5] pb-1.5 hover:border-[#262626] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" strokeWidth={1.3} />
              <span>
                {locale === "en" ? "Egypt · English / العربية" : "مصر · العربية / English"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal Copyright Bar */}
      <div className="border-t border-[#e5e5e5]">
        <div className="max-w-[1216px] mx-auto px-6 xl:px-0 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-[13px] font-light tracking-[0.5px] text-[#262626]">
            {f.copyright}
          </p>
          <p className="text-[12px] font-light text-[#6f6f6f]">
            {locale === "en"
              ? "Nasr City · 6th of October · Mariouteya · Sharm El-Sheikh"
              : "مدينة نصر · ٦ أكتوبر · المريوطية · شرم الشيخ"}
          </p>
        </div>
      </div>
    </footer>
  );
}
