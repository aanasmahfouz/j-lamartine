"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Share2,
  ChevronRight,
  MapPin,
  Mail,
  Check,
} from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { formatPrice, isRtl } from "@/i18n";
import type { Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  locale: Locale;
  dict: Dictionary;
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  locale,
  dict,
  product,
  related,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted, setCartOpen, showToast } =
    useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : ""
  );
  const [sizeDropdownOpen, setSizeDropdownOpen] = useState(false);
  const [sizeWarning, setSizeWarning] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("details");
  const [justAdded, setJustAdded] = useState(false);

  const rtl = isRtl(locale);
  const prefix = `/${locale}`;
  const wishlisted = isWishlisted(product.id);
  const currentColor = product.colors[selectedColorIdx] ?? product.colors[0];

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeWarning(true);
      setSizeDropdownOpen(true);
      return;
    }
    setSizeWarning(false);
    addToCart(product, selectedSize, selectedColorIdx);
    setJustAdded(true);
    showToast(`${dict.plp.addedToBag} — ${product.title[locale]}`);
    setTimeout(() => setJustAdded(false), 1600);
    setCartOpen(true);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        showToast(locale === "ar" ? "تم نسخ رابط القطعة" : "Link copied to clipboard");
      }
    } catch {
      // ignore
    }
  };

  const deptLabel =
    product.department === "women"
      ? dict.nav.women
      : product.department === "men"
      ? dict.nav.men
      : product.department === "kids"
      ? dict.nav.kids
      : product.department === "footwear"
      ? dict.nav.footwear
      : dict.nav.accessories;

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main id="main-content" className="pt-[58px] lg:pt-[177px]">
        {/* Exact 45/55 Editorial Split from bc-pdp.png */}
        <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[#e5e5e5]">
          {/* Left Studio Gallery Column (45%) */}
          <div className="lg:col-span-5 relative bg-[#efefef] min-h-[520px] lg:min-h-[760px] flex items-center justify-center overflow-hidden">
            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.title[locale]}
              className="w-full h-full object-cover object-top max-h-[840px]"
            />

            {/* Top-left translucent badge */}
            {product.badge && (
              <span className="absolute top-5 start-5 bg-white/85 px-3 py-1 text-[10px] font-normal uppercase tracking-[1.6px] text-[#262626]">
                {product.badge[locale]}
              </span>
            )}

            {/* Vertical Pagination Dots along inner edge matching bc-pdp.png */}
            {product.images.length > 1 && (
              <div className="jl-pdp-dots absolute top-10 end-5 flex flex-col gap-2.5 z-10">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Photo ${idx + 1}`}
                    data-active={activeImage === idx ? "true" : "false"}
                    onClick={() => setActiveImage(idx)}
                    className="cursor-pointer"
                  />
                ))}
              </div>
            )}

            {/* Thumbnail strip on mobile / bottom */}
            {product.images.length > 1 && (
              <div className="absolute bottom-4 inset-x-4 flex justify-center gap-2 lg:hidden">
                {product.images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`w-12 h-14 overflow-hidden border ${
                      activeImage === idx ? "border-[#262626]" : "border-transparent"
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info Panel (55%) */}
          <div className="lg:col-span-7 bg-white px-6 sm:px-10 lg:px-14 py-8 lg:py-10 flex">
            {/* Subtle Left Utility Icon Rail (Wishlist + Share) matching bc-pdp.png */}
            <div className="hidden sm:flex flex-col items-center gap-5 pe-8 pt-1 shrink-0">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={dict.header.wishlist}
                className="text-[#262626] hover:opacity-60 transition-opacity cursor-pointer"
              >
                <Heart
                  className={`w-[18px] h-[18px] ${
                    wishlisted ? "fill-[#262626]" : ""
                  }`}
                  strokeWidth={1.3}
                />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share"
                className="text-[#262626] hover:opacity-60 transition-opacity cursor-pointer"
              >
                <Share2 className="w-[17px] h-[17px]" strokeWidth={1.3} />
              </button>
            </div>

            {/* Centered Editorial Info Column */}
            <div className="w-full max-w-[520px] mx-auto lg:mx-0">
              {/* Breadcrumb */}
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-light text-[#6f6f6f] mb-7">
                <Link
                  href={`${prefix}/collections/${product.department}`}
                  className="hover:text-[#262626]"
                >
                  {deptLabel}
                </Link>
                <span>/</span>
                <span className="text-[#262626] font-normal">
                  {product.subCategoryLabel[locale]}
                </span>
              </div>

              {/* Title & Price */}
              <h1 className="text-[20px] font-normal leading-[28px] text-[#262626] mb-1.5">
                {product.title[locale]}
              </h1>
              <p className="text-[16px] font-light text-[#6f6f6f] mb-8">
                {formatPrice(product.priceEgp, locale)}
              </p>

              {/* Color Row */}
              <div className="py-4 border-b border-[#e5e5e5] flex items-center justify-between">
                <span className="text-[14px] font-normal text-[#262626]">
                  {dict.pdp.color}:{" "}
                  <span className="font-light">{currentColor.name[locale]}</span>
                </span>
                <div className="flex items-center gap-2">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      title={c.name[locale]}
                      aria-label={c.name[locale]}
                      className={`w-6 h-6 rounded-full p-[2px] border transition-colors cursor-pointer ${
                        idx === selectedColorIdx
                          ? "border-[#262626]"
                          : "border-transparent hover:border-[#d2d2d2]"
                      }`}
                    >
                      <span
                        className="block w-full h-full rounded-full border border-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector Row */}
              <div className="border-b border-[#e5e5e5]">
                <button
                  type="button"
                  onClick={() => setSizeDropdownOpen((prev) => !prev)}
                  className="w-full py-4 flex items-center justify-between text-[14px] text-[#262626] cursor-pointer"
                >
                  <span>
                    {selectedSize
                      ? `${dict.cart.size}: ${selectedSize}`
                      : dict.pdp.selectSize}
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#262626] transition-transform ${
                      sizeDropdownOpen ? "rotate-90" : rtl ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.3}
                  />
                </button>

                {sizeDropdownOpen && (
                  <div className="pb-5 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeWarning(false);
                          }}
                          className={`min-w-[52px] h-[40px] px-3 text-[13px] border transition-colors cursor-pointer ${
                            selectedSize === size
                              ? "border-[#262626] bg-[#262626] text-white"
                              : "border-[#e5e5e5] bg-white text-[#262626] hover:border-[#262626]"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    <Link
                      href={`${prefix}/size-guide`}
                      className="inline-block text-[12px] font-light text-[#6f6f6f] underline underline-offset-4 hover:text-[#262626]"
                    >
                      {dict.pdp.sizeGuide}
                    </Link>
                  </div>
                )}
              </div>

              {sizeWarning && (
                <p className="text-[12px] text-[#922222] mt-2">
                  {dict.pdp.chooseSizePrompt}
                </p>
              )}

              {/* Exact #262626 Full-Width Rectangular CTA Button matching bc-pdp.png */}
              <button
                type="button"
                onClick={handleAdd}
                className="mt-7 w-full h-[46px] bg-[#262626] text-white text-[12px] font-normal uppercase tracking-[2.4px] flex items-center justify-center gap-2 hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors duration-200 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.5} />
                    <span>{dict.pdp.added}</span>
                  </>
                ) : (
                  <span>{dict.pdp.addToCart}</span>
                )}
              </button>

              {/* Accordions: Details, Packaging, Shipping */}
              <div className="mt-8 divide-y divide-[#f2f2f2]">
                {[
                  {
                    id: "details",
                    label: dict.pdp.details,
                    content: (
                      <div className="space-y-2">
                        <p>{product.description[locale]}</p>
                        <p className="text-[#6f6f6f]">{product.composition[locale]}</p>
                        <p className="text-[11px] uppercase tracking-[1.2px] text-[#989898]">
                          {dict.pdp.sku}: {product.sku}
                        </p>
                      </div>
                    ),
                  },
                  {
                    id: "packaging",
                    label: dict.pdp.packaging,
                    content: <p>{dict.pdp.packagingText}</p>,
                  },
                  {
                    id: "shipping",
                    label: dict.pdp.shipping,
                    content: <p>{dict.pdp.shippingText}</p>,
                  },
                ].map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? null : acc.id)
                        }
                        className="w-full py-3.5 flex items-center justify-between text-[14px] font-normal text-[#262626] cursor-pointer"
                      >
                        <span>{acc.label}</span>
                        <ChevronRight
                          className={`w-4 h-4 text-[#262626] transition-transform ${
                            isOpen ? "rotate-90" : rtl ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.3}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-4 text-[13px] font-light leading-relaxed text-[#262626]">
                          {acc.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Hairline-Underlined Utility Links matching bc-pdp.png */}
              <div className="mt-9 pt-4 flex flex-wrap items-center justify-center sm:justify-start gap-8">
                <Link
                  href={`${prefix}/boutiques`}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[1.8px] text-[#262626] pb-1.5 border-b border-[#262626] hover:opacity-65 transition-opacity"
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.3} />
                  <span>{dict.pdp.findInBoutique}</span>
                </Link>
                <a
                  href={`https://wa.me/201212102802?text=${encodeURIComponent(
                    `Hello J.Lamartine, I have a question regarding ${product.title[locale]} (${product.sku}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[1.8px] text-[#262626] pb-1.5 border-b border-[#262626] hover:opacity-65 transition-opacity"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.3} />
                  <span>{dict.pdp.mayWeHelp}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Related Creations */}
        {related.length > 0 && (
          <section className="max-w-[1360px] mx-auto px-6 lg:px-8 py-16">
            <h2 className="text-[14px] font-normal uppercase tracking-[2.4px] text-[#262626] text-center mb-10">
              {dict.pdp.relatedTitle}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  locale={locale}
                  dict={dict}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
