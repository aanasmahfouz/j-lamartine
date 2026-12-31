import React from "react";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
import { getProductBySlug, PRODUCTS } from "@/data/catalog";
import { ProductDetailClient } from "@/components/catalog/ProductDetailClient";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const dict = getDictionary(locale);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.department === product.department
  ).slice(0, 4);

  const fallbackRelated =
    related.length >= 4
      ? related
      : [
          ...related,
          ...PRODUCTS.filter(
            (p) => p.id !== product.id && !related.some((r) => r.id === p.id)
          ).slice(0, 4 - related.length),
        ];

  return (
    <ProductDetailClient
      locale={locale}
      dict={dict}
      product={product}
      related={fallbackRelated}
    />
  );
}
