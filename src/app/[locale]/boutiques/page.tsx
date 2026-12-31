import React from "react";
import { notFound } from "next/navigation";
import { MapPin, Clock, Phone, ArrowUpRight, MessageCircle } from "lucide-react";
import { getDictionary, isValidLocale } from "@/i18n";
import { BOUTIQUES } from "@/data/boutiques";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default async function BoutiquesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const b = dict.boutiques;

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main id="main-content" className="pt-[92px] lg:pt-[177px]">
        {/* Editorial Intro */}
        <section className="max-w-[1216px] mx-auto px-6 xl:px-0 py-14 lg:py-20 text-center border-b border-[#e5e5e5]">
          <p className="text-[11px] uppercase tracking-[2.4px] text-[#6f6f6f] mb-4">
            {b.eyebrow}
          </p>
          <h1 className="text-[32px] lg:text-[42px] font-light tracking-[0.6px] text-[#262626] mb-5">
            {b.title}
          </h1>
          <p className="text-[15px] font-light text-[#6f6f6f] max-w-[640px] mx-auto leading-relaxed">
            {b.subtitle}
          </p>
        </section>

        {/* 4 Branches Architectural Grid */}
        <section className="max-w-[1216px] mx-auto px-6 xl:px-0 py-16 space-y-16">
          {BOUTIQUES.map((branch, idx) => (
            <article
              key={branch.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#e5e5e5] last:border-b-0 last:pb-0"
            >
              <div
                className={`lg:col-span-6 aspect-[16/10] bg-[#f2f2f2] overflow-hidden ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={branch.image}
                  alt={branch.name[locale]}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <p className="text-[11px] uppercase tracking-[2px] text-[#8d8277]">
                  0{idx + 1} · {branch.city[locale]} · {branch.mall[locale]}
                </p>
                <h2 className="text-[26px] font-light text-[#262626]">
                  {branch.name[locale]}
                </h2>

                <div className="space-y-3 pt-2 text-[14px] font-light text-[#262626]">
                  <p className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#6f6f6f] shrink-0 mt-1"
                      strokeWidth={1.3}
                    />
                    <span>{branch.address[locale]}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock
                      className="w-4 h-4 text-[#6f6f6f] shrink-0"
                      strokeWidth={1.3}
                    />
                    <span>
                      {b.hoursLabel}: {branch.hours[locale]}
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone
                      className="w-4 h-4 text-[#6f6f6f] shrink-0"
                      strokeWidth={1.3}
                    />
                    <span dir="ltr">{branch.phone}</span>
                  </p>
                </div>

                <p className="text-[12px] uppercase tracking-[1.4px] text-[#6f6f6f] pt-1">
                  {b.allDepartments}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-[44px] px-6 bg-[#262626] text-white text-[11px] uppercase tracking-[2px] inline-flex items-center gap-2 hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors"
                  >
                    <span>{b.getDirections}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.4} />
                  </a>

                  <a
                    href={branch.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-[44px] px-6 border border-[#262626] text-[#262626] text-[11px] uppercase tracking-[2px] inline-flex items-center gap-2 hover:bg-[#f2f2f2] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.4} />
                    <span>{b.whatsapp}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
