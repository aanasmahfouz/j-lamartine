import React from "react";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
import { getCollectionMeta, getProductsByCollection } from "@/data/catalog";
import { CollectionClient } from "@/components/catalog/CollectionClient";

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<{ sub?: string }>;
}) {
  const { locale, category } = await params;
  const { sub } = await searchParams;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const meta = getCollectionMeta(category);
  const products = getProductsByCollection(category);

  return (
    <CollectionClient
      locale={locale}
      dict={dict}
      collectionSlug={category}
      initialSub={sub}
      title={meta.title[locale]}
      editorialImage={meta.editorialImage}
      subCategories={meta.subCategories}
      products={products}
    />
  );
}
