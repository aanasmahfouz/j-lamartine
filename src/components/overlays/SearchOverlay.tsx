"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { formatPrice } from "@/i18n";
import { PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

interface SearchOverlayProps {
  locale: Locale;
  dict: Dictionary;
  topOffset: number;
}

export function SearchOverlay({ locale, dict, topOffset }: SearchOverlayProps) {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, setSearchOpen]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.title.en.toLowerCase().includes(q) ||
        p.title.ar.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.subCategoryLabel.en.toLowerCase().includes(q) ||
        p.subCategoryLabel.ar.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [query]);

  const suggestions = PRODUCTS.slice(0, 8);
  const prefix = `/${locale}`;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          {/* Dark Scrim Below Panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/45 z-[1090]"
            style={{ top: topOffset }}
          />

          {/* Exact Reference Full-Width Crisp White Search Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed left-0 right-0 bg-white z-[1095] border-t border-[#e5e5e5] shadow-[0_24px_48px_rgba(0,0,0,0.12)] max-h-[82vh] overflow-y-auto"
            style={{ top: topOffset }}
          >
            <div className="max-w-[1360px] mx-auto px-6 lg:px-14 pt-6 pb-12">
              {/* Centered Search Input */}
              <div className="max-w-[440px] mx-auto mb-10 relative flex items-center border-b border-[#e5e5e5] focus-within:border-[#262626] transition-colors">
                <Search className="w-[18px] h-[18px] text-[#262626] shrink-0" strokeWidth={1.35} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={dict.search.placeholder}
                  className="w-full py-3 px-4 text-[16px] font-light text-[#262626] placeholder:text-[#6f6f6f] bg-transparent focus:outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="p-1 text-[#6f6f6f] hover:text-[#262626]"
                  >
                    <X className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label={dict.header.closeMenu}
                    className="p-1 text-[#6f6f6f] hover:text-[#262626]"
                  >
                    <X className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                )}
              </div>

              {query.trim().length > 0 ? (
                /* Live Search Results */
                <div>
                  <h2 className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626] mb-6">
                    {dict.search.resultsTitle} ({filteredProducts.length})
                  </h2>
                  {filteredProducts.length === 0 ? (
                    <p className="text-[14px] font-light text-[#6f6f6f] py-8 text-center">
                      {dict.search.noResults}
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                      {filteredProducts.slice(0, 8).map((item) => (
                        <Link
                          key={item.id}
                          href={`${prefix}/product/${item.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="group block"
                        >
                          <div className="aspect-[3/4] bg-[#f2f2f2] overflow-hidden mb-2.5">
                            <img
                              src={item.images[0]}
                              alt={item.title[locale]}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <p className="text-[13px] font-normal text-[#262626] truncate">
                            {item.title[locale]}
                          </p>
                          <p className="text-[12px] font-light text-[#6f6f6f] mt-0.5">
                            {formatPrice(item.priceEgp, locale)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Exact Reference 2-Part Layout: 3 Columns Left | Hairline | 4x2 Suggestions Right */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
                  <div className="lg:col-span-7 grid grid-cols-3 gap-6 lg:pe-10">
                    {/* IDEAS */}
                    <div>
                      <h2 className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626] mb-4">
                        {dict.search.ideas}
                      </h2>
                      <ul className="space-y-3">
                        {dict.search.ideaLinks.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={`${prefix}${item.href}`}
                              onClick={() => setSearchOpen(false)}
                              className="text-[14px] font-light text-[#262626] hover:text-[#6f6f6f] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* WOMEN */}
                    <div>
                      <Link
                        href={`${prefix}/collections/women`}
                        onClick={() => setSearchOpen(false)}
                        className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626] mb-4 block"
                      >
                        {dict.search.women}
                      </Link>
                      <ul className="space-y-3">
                        <li>
                          <Link
                            href={`${prefix}/collections/new-arrivals`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.newArrivals}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/women?sub=knitwear`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.knitwear}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/women?sub=coats-jackets`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.coatsJackets}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/footwear`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.allShoes}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/accessories`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.allAccessories}
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* MEN */}
                    <div>
                      <Link
                        href={`${prefix}/collections/men`}
                        onClick={() => setSearchOpen(false)}
                        className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626] mb-4 block"
                      >
                        {dict.search.men}
                      </Link>
                      <ul className="space-y-3">
                        <li>
                          <Link
                            href={`${prefix}/collections/new-arrivals`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.newArrivals}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/men?sub=knitwear`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.knitwear}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/men?sub=coats-jackets`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.coatsJackets}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/men?sub=blazers`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.megaMenu.links.blazers}
                          </Link>
                        </li>
                        <li>
                          <Link
                            href={`${prefix}/collections/kids`}
                            onClick={() => setSearchOpen(false)}
                            className="text-[14px] font-light text-[#6f6f6f] hover:text-[#262626]"
                          >
                            {dict.search.kids}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Right 4x2 Visual Product Suggestions Grid */}
                  <div className="lg:col-span-5 lg:border-s lg:border-[#e5e5e5] lg:ps-10">
                    <h2 className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626] mb-5">
                      {dict.search.suggestions}
                    </h2>
                    <div className="grid grid-cols-4 gap-3.5">
                      {suggestions.map((product) => (
                        <Link
                          key={product.id}
                          href={`${prefix}/product/${product.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="group relative aspect-[3/4] bg-[#f2f2f2] overflow-hidden block"
                          title={product.title[locale]}
                        >
                          <img
                            src={product.images[0]}
                            alt={product.title[locale]}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
