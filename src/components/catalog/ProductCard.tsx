"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Plus, X } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { formatPrice } from "@/i18n";
import type { Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  locale: Locale;
  dict: Dictionary;
}

export function ProductCard({ product, locale, dict }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, showToast, setCartOpen } =
    useStore();
  const [hovered, setHovered] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const prefix = `/${locale}`;
  const displayIdx =
    hovered && product.images.length > 1 ? 1 : activeImgIdx;
  const totalImages = Math.max(product.images.length, 1);

  const handleQuickAddSize = (size: string) => {
    addToCart(product, size, 0);
    setQuickAddOpen(false);
    showToast(`${dict.plp.addedToBag} — ${product.title[locale]}`);
    setCartOpen(true);
  };

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setQuickAddOpen(false);
      }}
    >
      {/* Studio Image Box — Exact 328/418 proportion from reference */}
      <div className="relative aspect-[328/418] w-full bg-[#f2f2f2] overflow-hidden">
        <Link
          href={`${prefix}/product/${product.slug}`}
          className="block w-full h-full"
        >
          <img
            src={product.images[displayIdx] ?? product.images[0]}
            alt={product.title[locale]}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-Left Translucent Pill Badge (e.g. WINTER EDIT) */}
        {product.badge && (
          <span className="absolute top-3 start-3 bg-white/85 backdrop-blur-[2px] px-2.5 py-1 text-[10px] font-normal uppercase tracking-[1.4px] text-[#262626] pointer-events-none">
            {product.badge[locale]}
          </span>
        )}

        {/* Top-Right Circular White Wishlist Heart Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={dict.header.wishlist}
          className="absolute top-3 end-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted
                ? "fill-[#262626] text-[#262626]"
                : "text-[#262626]"
            }`}
            strokeWidth={1.3}
          />
        </button>

        {/* Quick-Add Size Picker Overlay */}
        {quickAddOpen && (
          <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-sm p-3.5 border-t border-[#e5e5e5] z-20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase tracking-[1.6px] text-[#6f6f6f]">
                {dict.pdp.selectSize}
              </span>
              <button
                type="button"
                onClick={() => setQuickAddOpen(false)}
                className="text-[#262626] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.4} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleQuickAddSize(size)}
                  className="min-w-[34px] h-[30px] px-2 border border-[#e5e5e5] bg-white text-[11px] text-[#262626] hover:border-[#262626] hover:bg-[#262626] hover:text-white transition-colors cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Exact Reference Bottom Progress Hairline Indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e5e5e5] flex">
          {Array.from({ length: totalImages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`View image ${idx + 1}`}
              onMouseEnter={() => setActiveImgIdx(idx)}
              className={`flex-1 h-full transition-colors cursor-pointer ${
                idx === displayIdx ? "bg-[#262626]" : "bg-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info Row Matching Reference Card Typography */}
      <div className="pt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`${prefix}/product/${product.slug}`}
            className="text-[14px] font-normal leading-[20px] text-[#262626] hover:opacity-70 transition-opacity block truncate"
          >
            {product.title[locale]}
          </Link>
          <p className="text-[13px] font-light leading-[18px] text-[#262626] mt-1">
            {formatPrice(product.priceEgp, locale)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (product.sizes.length === 1) {
              handleQuickAddSize(product.sizes[0]);
            } else {
              setQuickAddOpen((prev) => !prev);
            }
          }}
          aria-label={dict.plp.quickAdd}
          title={dict.plp.quickAdd}
          className="p-1 text-[#262626] hover:opacity-60 transition-opacity cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" strokeWidth={1.35} />
        </button>
      </div>
    </article>
  );
}
