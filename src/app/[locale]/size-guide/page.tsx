import React from "react";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default async function SizeGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const womenRows = [
    ["XS", "36", "82–85", "64–67", "90–93"],
    ["S", "38", "86–89", "68–71", "94–97"],
    ["M", "40", "90–94", "72–76", "98–102"],
    ["L", "42", "95–99", "77–81", "103–107"],
    ["XL", "44", "100–105", "82–87", "108–113"],
  ];

  const menRows = [
    ["S", "46", "92–96", "78–82"],
    ["M", "48", "97–101", "83–87"],
    ["L", "50", "102–106", "88–92"],
    ["XL", "52", "107–111", "93–98"],
    ["XXL", "54", "112–116", "99–104"],
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main
        id="main-content"
        className="pt-[92px] lg:pt-[177px] max-w-[900px] mx-auto px-6 pb-24 space-y-14"
      >
        <div className="py-12 text-center border-b border-[#e5e5e5]">
          <h1 className="text-[32px] lg:text-[36px] font-light tracking-[0.72px] text-[#262626]">
            {dict.footer.links.sizeGuide}
          </h1>
        </div>

        {/* Women Table */}
        <section>
          <h2 className="text-[14px] uppercase tracking-[2px] font-medium text-[#262626] mb-5">
            {dict.nav.women} (cm)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#262626] text-[12px] uppercase tracking-[1.4px] text-[#6f6f6f]">
                  <th className="py-3 text-start font-normal">INT</th>
                  <th className="py-3 text-start font-normal">EU</th>
                  <th className="py-3 text-start font-normal">
                    {locale === "ar" ? "الصدر" : "Bust"}
                  </th>
                  <th className="py-3 text-start font-normal">
                    {locale === "ar" ? "الخصر" : "Waist"}
                  </th>
                  <th className="py-3 text-start font-normal">
                    {locale === "ar" ? "الأرداف" : "Hips"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5] font-light">
                {womenRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} className="py-3.5 text-[#262626]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Men Table */}
        <section>
          <h2 className="text-[14px] uppercase tracking-[2px] font-medium text-[#262626] mb-5">
            {dict.nav.men} (cm)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#262626] text-[12px] uppercase tracking-[1.4px] text-[#6f6f6f]">
                  <th className="py-3 text-start font-normal">INT</th>
                  <th className="py-3 text-start font-normal">EU / IT</th>
                  <th className="py-3 text-start font-normal">
                    {locale === "ar" ? "الصدر" : "Chest"}
                  </th>
                  <th className="py-3 text-start font-normal">
                    {locale === "ar" ? "الخصر" : "Waist"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5] font-light">
                {menRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} className="py-3.5 text-[#262626]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
