"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";
import { ProductCard } from "../catalog/ProductCard";

export function WishlistClient({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const prefix = `/${locale}`;

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main
        id="main-content"
        className="pt-[92px] lg:pt-[177px] max-w-[1320px] mx-auto px-6 lg:px-8 pb-20"
      >
        <div className="py-12 text-center border-b border-[#e5e5e5] mb-12">
          <h1 className="text-[32px] lg:text-[36px] font-light tracking-[0.72px] text-[#262626]">
            {dict.wishlist.title} ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center">
            <Heart className="w-8 h-8 text-[#d2d2d2] mb-4" strokeWidth={1.2} />
            <h2 className="text-[20px] font-light text-[#262626] mb-2">
              {dict.wishlist.emptyTitle}
            </h2>
            <p className="text-[14px] font-light text-[#6f6f6f] max-w-[360px] mb-8">
              {dict.wishlist.emptySubtitle}
            </p>
            <Link
              href={`${prefix}/collections/new-arrivals`}
              className="px-8 py-3.5 bg-[#262626] text-white text-[12px] uppercase tracking-[2px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors"
            >
              {dict.cart.exploreCta}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
            {savedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
        )}
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
