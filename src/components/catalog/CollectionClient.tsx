"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { isRtl } from "@/i18n";
import type { Product } from "@/data/catalog";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";
import { ProductCard } from "./ProductCard";

interface CollectionClientProps {
  locale: Locale;
  dict: Dictionary;
  collectionSlug: string;
  initialSub?: string;
  title: string;
  editorialImage: string;
  subCategories: { key: string; label: { en: string; ar: string } }[];
  products: Product[];
}

export function CollectionClient({
  locale,
  dict,
  collectionSlug,
  initialSub,
  title,
  editorialImage,
  subCategories,
  products,
}: CollectionClientProps) {
  const [selectedSub, setSelectedSub] = useState<string>(initialSub || "all");
  const [sortBy, setSortBy] = useState<"featured" | "asc" | "desc">("featured");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const rtl = isRtl(locale);
  const prefix = `/${locale}`;

  const allSizes = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => p.sizes.forEach((sz) => s.add(sz)));
    return Array.from(s);
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedSub !== "all") {
      list = list.filter((p) => p.subCategory === selectedSub);
    }
    if (selectedSize !== "all") {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }
    if (sortBy === "asc") {
      list.sort((a, b) => a.priceEgp - b.priceEgp);
    } else if (sortBy === "desc") {
      list.sort((a, b) => b.priceEgp - a.priceEgp);
    }
    return list;
  }, [products, selectedSub, selectedSize, sortBy]);

  const firstFour = filtered.slice(0, 4);
  const remaining = filtered.slice(4);
  const showEditorialSplit = filtered.length >= 2;

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      {/* Spacer for fixed 177px desktop / 92px mobile header */}
      <main id="main-content" className="pt-[92px] lg:pt-[177px]">
        {/* Breadcrumb Row — matches bc-plp.png */}
        <div className="w-full px-6 lg:px-8 py-4 flex items-center gap-2.5 text-[13px]">
          <Link
            href={prefix}
            className="text-[#6f6f6f] underline underline-offset-4 hover:text-[#262626]"
          >
            {dict.plp.home}
          </Link>
          <span className="text-[#989898]">/</span>
          <span className="font-medium text-[#262626]">{title}</span>
        </div>

        {/* Soft #fafafa Sub-Category Navigation Ribbon — matches bc-plp.png */}
        {subCategories.length > 0 && (
          <div className="w-full bg-[#fafafa] border-y border-[#f2f2f2] py-4 px-6 overflow-x-auto">
            <div className="flex items-center justify-start sm:justify-center gap-6 lg:gap-9 min-w-max">
              <button
                type="button"
                onClick={() => setSelectedSub("all")}
                className={`text-[11px] uppercase tracking-[1.8px] pb-0.5 transition-colors cursor-pointer ${
                  selectedSub === "all"
                    ? "text-[#262626] font-medium border-b border-[#262626]"
                    : "text-[#6f6f6f] font-light hover:text-[#262626]"
                }`}
              >
                {dict.plp.allItems}
              </button>
              {subCategories.map((sub) => (
                <button
                  key={sub.key}
                  type="button"
                  onClick={() => setSelectedSub(sub.key)}
                  className={`text-[11px] uppercase tracking-[1.8px] pb-0.5 transition-colors cursor-pointer ${
                    selectedSub === sub.key
                      ? "text-[#262626] font-medium border-b border-[#262626]"
                      : "text-[#6f6f6f] font-light hover:text-[#262626]"
                  }`}
                >
                  {sub.label[locale]}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Centered 36px Light Editorial H1 — matches bc-plp.png exact typography */}
        <div className="py-10 lg:py-12 px-6 text-center">
          <h1 className="text-[32px] lg:text-[36px] font-light tracking-[0.72px] leading-[42px] text-[#262626]">
            {title}
          </h1>
        </div>

        {/* Sticky Hairline Filters Bar — matches bc-plp.png & bc-plp-scrolled.png */}
        <div className="sticky top-[58px] lg:top-[47px] z-[900] bg-white/95 backdrop-blur-sm border-y border-[#e5e5e5] px-6 lg:px-8 h-[46px] flex items-center justify-between">
          <span className="text-[12px] font-light text-[#6f6f6f]">
            {filtered.length} {dict.plp.itemsCount}
          </span>

          <div className="flex items-center gap-6">
            {(selectedSub !== "all" || selectedSize !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSub("all");
                  setSelectedSize("all");
                }}
                className="text-[11px] font-light text-[#6f6f6f] underline underline-offset-4 hover:text-[#262626] cursor-pointer"
              >
                {dict.plp.clearFilters}
              </button>
            )}
            <button
              type="button"
              onClick={() => setFilterDrawerOpen(true)}
              className="inline-flex items-center gap-2 text-[12px] font-normal uppercase tracking-[1.6px] text-[#262626] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <span>{dict.plp.filters}</span>
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.4} />
            </button>
          </div>
        </div>

        {/* Product Grid — Exact Asymmetric 2x2 + Monumental Editorial Portrait + 4-Col Grid */}
        <section className="px-4 sm:px-6 lg:px-8 pt-6 pb-20">
          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-[16px] font-light text-[#6f6f6f] mb-6">
                {dict.plp.noProducts}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSub("all");
                  setSelectedSize("all");
                }}
                className="px-7 py-3 bg-[#262626] text-white text-[12px] uppercase tracking-[2px] cursor-pointer"
              >
                {dict.plp.clearFilters}
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {showEditorialSplit ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  {/* Left 2x2 Product Cards */}
                  <div className="lg:col-span-6 grid grid-cols-2 gap-x-4 gap-y-8">
                    {firstFour.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        locale={locale}
                        dict={dict}
                      />
                    ))}
                  </div>

                  {/* Right Monumental Editorial Campaign Portrait (Matches bc-plp.png & bc-plp-scrolled.png!) */}
                  <div className="lg:col-span-6 relative min-h-[480px] lg:min-h-full bg-[#262626] overflow-hidden group">
                    <img
                      src={editorialImage}
                      alt={title}
                      className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                    <div className="absolute bottom-10 inset-x-8 text-white">
                      <p className="text-[11px] uppercase tracking-[2.4px] text-white/85 mb-2">
                        {dict.plp.editorialTag}
                      </p>
                      <h2 className="text-[24px] font-light tracking-[0.5px] mb-5">
                        {collectionSlug === "kids"
                          ? dict.megaMenu.highlights.kidsUniverse
                          : dict.home.slide1.title}
                      </h2>
                      <Link
                        href={`${prefix}/our-world`}
                        className="jl-hero-link"
                      >
                        {dict.plp.editorialCta}
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
                  {filtered.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      locale={locale}
                      dict={dict}
                    />
                  ))}
                </div>
              )}

              {/* Standard 4-Column Row Below */}
              {showEditorialSplit && remaining.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 pt-2">
                  {remaining.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      locale={locale}
                      dict={dict}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Monochrome Filters & Sort Slide-Over Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterDrawerOpen(false)}
              className="fixed inset-0 bg-black/45 z-[1200]"
            />
            <motion.aside
              initial={{ x: rtl ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: rtl ? "-100%" : "100%" }}
              transition={{ duration: 0.28 }}
              className="fixed top-0 bottom-0 end-0 w-full max-w-[380px] bg-white z-[1210] flex flex-col shadow-2xl"
            >
              <div className="h-[60px] px-6 border-b border-[#e5e5e5] flex items-center justify-between">
                <span className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626]">
                  {dict.plp.filters}
                </span>
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#262626]" strokeWidth={1.4} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                {/* Sort */}
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[1.8px] text-[#262626] mb-3.5">
                    {dict.plp.sortBy}
                  </h3>
                  <div className="space-y-2">
                    {[
                      { id: "featured", label: dict.plp.sortFeatured },
                      { id: "asc", label: dict.plp.sortPriceAsc },
                      { id: "desc", label: dict.plp.sortPriceDesc },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSortBy(opt.id as "featured" | "asc" | "desc")
                        }
                        className={`w-full text-start px-3.5 py-2.5 text-[13px] border transition-colors cursor-pointer ${
                          sortBy === opt.id
                            ? "border-[#262626] bg-[#262626] text-white"
                            : "border-[#e5e5e5] text-[#262626] hover:border-[#262626]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[1.8px] text-[#262626] mb-3.5">
                    {dict.plp.filterSize}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSize("all")}
                      className={`px-3.5 py-2 text-[12px] border transition-colors cursor-pointer ${
                        selectedSize === "all"
                          ? "border-[#262626] bg-[#262626] text-white"
                          : "border-[#e5e5e5] text-[#262626] hover:border-[#262626]"
                      }`}
                    >
                      {dict.plp.allItems}
                    </button>
                    {allSizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] px-3 py-2 text-[12px] border transition-colors cursor-pointer ${
                          selectedSize === size
                            ? "border-[#262626] bg-[#262626] text-white"
                            : "border-[#e5e5e5] text-[#262626] hover:border-[#262626]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-[#e5e5e5] space-y-2.5">
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="w-full h-[46px] bg-[#262626] text-white text-[12px] uppercase tracking-[2px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors cursor-pointer"
                >
                  {dict.plp.applyFilters} ({filtered.length})
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
