"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, ShoppingBag, MessageCircle, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { formatPrice, isRtl } from "@/i18n";
import { useStore } from "@/context/StoreContext";

interface CartDrawerProps {
  locale: Locale;
  dict: Dictionary;
}

export function CartDrawer({ locale, dict }: CartDrawerProps) {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const rtl = isRtl(locale);
  const prefix = `/${locale}`;

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  const whatsappSummary = encodeURIComponent(
    `Hello J.Lamartine, I would like to reserve:\n` +
      cart
        .map(
          (i) =>
            `- ${i.title[locale]} (${i.size}, ${i.color[locale]}) x${i.quantity}`
        )
        .join("\n") +
      `\nTotal: ${formatPrice(cartSubtotal, locale)}`
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCartOpen(false);
              setOrderPlaced(false);
            }}
            className="fixed inset-0 bg-black/45 z-[1200]"
          />

          <motion.aside
            initial={{ x: rtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: rtl ? "-100%" : "100%" }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 bottom-0 end-0 w-full max-w-[440px] bg-white z-[1210] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="h-[64px] px-6 border-b border-[#e5e5e5] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#262626]" strokeWidth={1.35} />
                <h2 className="text-[12px] font-medium uppercase tracking-[2px] text-[#262626]">
                  {dict.cart.title} ({cart.reduce((a, b) => a + b.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setOrderPlaced(false);
                }}
                aria-label={dict.header.closeMenu}
                className="p-1.5 text-[#262626] hover:opacity-60 transition-opacity cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.4} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-12 h-12 rounded-full border border-[#262626] flex items-center justify-center mb-5">
                    <Check className="w-5 h-5 text-[#262626]" strokeWidth={1.4} />
                  </div>
                  <h3 className="text-[20px] font-light text-[#262626] mb-3">
                    {dict.cart.orderPlacedTitle}
                  </h3>
                  <p className="text-[14px] font-light text-[#6f6f6f] max-w-[320px] leading-relaxed mb-8">
                    {dict.cart.orderPlacedBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderPlaced(false);
                      setCartOpen(false);
                    }}
                    className="w-full h-[46px] bg-[#262626] text-white text-[12px] uppercase tracking-[2px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors cursor-pointer"
                  >
                    {dict.cart.continueShopping}
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <ShoppingBag
                    className="w-8 h-8 text-[#d2d2d2] mb-4"
                    strokeWidth={1.2}
                  />
                  <h3 className="text-[18px] font-light text-[#262626] mb-2">
                    {dict.cart.emptyTitle}
                  </h3>
                  <p className="text-[14px] font-light text-[#6f6f6f] mb-8 max-w-[280px]">
                    {dict.cart.emptySubtitle}
                  </p>
                  <Link
                    href={`${prefix}/collections/new-arrivals`}
                    onClick={() => setCartOpen(false)}
                    className="px-7 py-3.5 bg-[#262626] text-white text-[12px] uppercase tracking-[2px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors"
                  >
                    {dict.cart.exploreCta}
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#e5e5e5]">
                  {cart.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="py-5 first:pt-0 flex gap-4"
                    >
                      <Link
                        href={`${prefix}/product/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="w-[86px] h-[112px] bg-[#f2f2f2] shrink-0 overflow-hidden block"
                      >
                        <img
                          src={item.image}
                          alt={item.title[locale]}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <Link
                            href={`${prefix}/product/${item.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="text-[14px] font-normal text-[#262626] hover:underline line-clamp-2"
                          >
                            {item.title[locale]}
                          </Link>
                          <p className="text-[12px] font-light text-[#6f6f6f] mt-1">
                            {dict.cart.color}: {item.color[locale]} · {dict.cart.size}:{" "}
                            {item.size}
                          </p>
                          <p className="text-[13px] font-normal text-[#262626] mt-1.5">
                            {formatPrice(item.priceEgp, locale)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#e5e5e5]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.size, -1)
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#262626] hover:bg-[#f2f2f2] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" strokeWidth={1.4} />
                            </button>
                            <span className="w-8 text-center text-[12px] text-[#262626]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.size, 1)
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#262626] hover:bg-[#f2f2f2] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" strokeWidth={1.4} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.size)}
                            className="text-[12px] font-light text-[#6f6f6f] underline underline-offset-4 hover:text-[#262626] cursor-pointer"
                          >
                            {dict.cart.remove}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {cart.length > 0 && !orderPlaced && (
              <div className="border-t border-[#e5e5e5] px-6 py-5 bg-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-light text-[#6f6f6f]">
                    {dict.cart.subtotal}
                  </span>
                  <span className="text-[16px] font-normal text-[#262626]">
                    {formatPrice(cartSubtotal, locale)}
                  </span>
                </div>
                <p className="text-[12px] font-light text-[#6f6f6f]">
                  {dict.cart.shippingNote}
                </p>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-[46px] bg-[#262626] text-white text-[12px] font-normal uppercase tracking-[2px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors cursor-pointer"
                >
                  {dict.cart.checkout}
                </button>

                <a
                  href={`https://wa.me/201212102802?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-[44px] border border-[#262626] text-[#262626] text-[11px] font-normal uppercase tracking-[1.6px] flex items-center justify-center gap-2 hover:bg-[#f2f2f2] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.35} />
                  <span>{dict.cart.whatsappOrder}</span>
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
