import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
import { HERO_MEDIA } from "@/data/catalog";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default async function OurWorldPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const w = dict.ourWorld;
  const prefix = `/${locale}`;

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main id="main-content" className="pt-[58px] lg:pt-[177px]">
        {/* Full-bleed Campaign Hero */}
        <section className="relative w-full h-[540px] lg:h-[640px] overflow-hidden bg-[#181818]">
          <img
            src={HERO_MEDIA.ourWorldHero}
            alt={w.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-[11px] uppercase tracking-[2.8px] text-white/85 mb-4">
              {w.eyebrow}
            </p>
            <h1 className="text-[32px] lg:text-[44px] font-light tracking-[0.6px] text-white max-w-[700px]">
              {w.title}
            </h1>
            <p className="text-[15px] lg:text-[17px] font-light text-white/90 max-w-[640px] mt-5 leading-relaxed">
              {w.lead}
            </p>
          </div>
        </section>

        {/* Three Editorial Pillars */}
        <section
          id="craft"
          className="max-w-[1216px] mx-auto px-6 xl:px-0 py-20 border-b border-[#e5e5e5]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {w.pillars.map((pillar) => (
              <div key={pillar.num} className="space-y-4">
                <span className="font-editorial text-[34px] font-light text-[#8d8277] block">
                  {pillar.num}
                </span>
                <h2 className="text-[18px] font-normal text-[#262626]">
                  {pillar.title}
                </h2>
                <p className="text-[14px] font-light leading-relaxed text-[#6f6f6f]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Women / Men / Kids Three-Column Editorial Gallery */}
        <section className="max-w-[1216px] mx-auto px-6 xl:px-0 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: dict.nav.women,
                href: `${prefix}/collections/women`,
                image: HERO_MEDIA.editorialWomen,
              },
              {
                label: dict.nav.men,
                href: `${prefix}/collections/men`,
                image: HERO_MEDIA.editorialMen,
              },
              {
                label: dict.nav.kids,
                href: `${prefix}/collections/kids`,
                image: HERO_MEDIA.editorialKids,
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group relative aspect-[3/4] overflow-hidden bg-[#262626] block"
              >
                <img
                  src={card.image}
                  alt={card.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="jl-hero-link">{card.label}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
            <Link
              href={`${prefix}/boutiques`}
              className="h-[46px] px-8 bg-[#262626] text-white text-[12px] uppercase tracking-[2px] inline-flex items-center hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors"
            >
              {w.ctaBoutiques}
            </Link>
            <Link
              href={`${prefix}/collections/winter-edit`}
              className="h-[46px] px-8 border border-[#262626] text-[#262626] text-[12px] uppercase tracking-[2px] inline-flex items-center hover:bg-[#f2f2f2] transition-colors"
            >
              {w.ctaCollection}
            </Link>
          </div>
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
