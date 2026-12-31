import React from "react";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const items =
    locale === "ar"
      ? [
          {
            id: "shipping",
            q: "ما هي مدة التوصيل داخل مصر؟",
            a: "التوصيل السريع داخل القاهرة الكبرى والجيزة خلال ٢٤ إلى ٤٨ ساعة، وباقي المحافظات خلال ٢ إلى ٤ أيام عمل.",
          },
          {
            id: "returns",
            q: "ما هي سياسة الاستبدال والاسترجاع؟",
            a: "يمكنك الاستبدال أو الاسترجاع مجاناً خلال ٣٠ يوماً بشرط الاحتفاظ بحالة القطعة الأصلية والفاتورة، وذلك في أي من فروع J.Lamartine الأربعة (جنينة مول مدينة نصر، ٦ أكتوبر، المريوطية، جنينة سيتي شرم الشيخ).",
          },
          {
            id: "branches",
            q: "أين تقع فروع J.Lamartine؟",
            a: "فروعنا الأربعة في مصر: جنينة مول بمدينة نصر (القاهرة)، مدينة ٦ أكتوبر (الجيزة)، المريوطية (الجيزة)، وجنينة سيتي بخليج نعمة (شرم الشيخ).",
          },
          {
            id: "privacy",
            q: "كيف تحمي J.Lamartine بياناتي وملفات الارتباط؟",
            a: "نلتزم بأعلى معايير الخصوصية؛ تُستخدم البيانات فقط لإتمام طلباتك وتخصيص تجربة التصفح باللغتين العربية والإنجليزية ولا تتم مشاركتها مع أي أطراف غير مصرح بها.",
          },
        ]
      : [
          {
            id: "shipping",
            q: "What are the delivery timeframes across Egypt?",
            a: "Express delivery across Greater Cairo and Giza takes 24–48 hours. Nationwide Egypt delivery arrives within 2–4 business days.",
          },
          {
            id: "returns",
            q: "What is J.Lamartine's exchange & return policy?",
            a: "Complimentary exchanges and returns are welcomed within 30 days for unworn pieces with original tags at any of our four Egypt boutiques: Genena Mall Nasr City, 6th of October, Mariouteya, and Genena City Sharm El-Sheikh.",
          },
          {
            id: "branches",
            q: "Where are J.Lamartine boutiques located?",
            a: "J.Lamartine operates four flagship Mega Fashion Store locations across Egypt: Genena Mall (Nasr City, Cairo), Genena City (Naama Bay, Sharm El-Sheikh), 6th of October City, and Mariouteya (Giza).",
          },
          {
            id: "privacy",
            q: "How does J.Lamartine handle privacy & cookies?",
            a: "Essential cookies preserve your shopping bag, wishlist, and Arabic/English language preference locally on your device. Personal contact details are used solely to assist with your boutique inquiries.",
          },
        ];

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main
        id="main-content"
        className="pt-[92px] lg:pt-[177px] max-w-[840px] mx-auto px-6 pb-24"
      >
        <div className="py-12 text-center border-b border-[#e5e5e5] mb-12">
          <h1 className="text-[32px] lg:text-[36px] font-light tracking-[0.72px] text-[#262626]">
            {dict.footer.links.faq}
          </h1>
        </div>

        <div className="divide-y divide-[#e5e5e5]">
          {items.map((item) => (
            <section key={item.id} id={item.id} className="py-8">
              <h2 className="text-[18px] font-normal text-[#262626] mb-3">
                {item.q}
              </h2>
              <p className="text-[14px] font-light leading-relaxed text-[#6f6f6f]">
                {item.a}
              </p>
            </section>
          ))}
        </div>
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
