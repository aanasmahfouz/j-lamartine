"use client";

import React, { useState } from "react";
import { MessageCircle, MapPin, Check } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { BOUTIQUES } from "@/data/boutiques";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";

export function ContactClient({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState(BOUTIQUES[0].id);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-white">
      <Header locale={locale} dict={dict} variant="solid" />

      <main
        id="main-content"
        className="pt-[92px] lg:pt-[177px] max-w-[1100px] mx-auto px-6 pb-20"
      >
        <div className="py-12 text-center border-b border-[#e5e5e5] mb-14">
          <h1 className="text-[32px] lg:text-[36px] font-light tracking-[0.72px] text-[#262626] mb-4">
            {dict.contact.title}
          </h1>
          <p className="text-[15px] font-light text-[#6f6f6f] max-w-[560px] mx-auto">
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="p-10 bg-[#fafafa] border border-[#e5e5e5] text-center">
                <div className="w-11 h-11 rounded-full border border-[#262626] mx-auto flex items-center justify-center mb-4">
                  <Check className="w-5 h-5 text-[#262626]" strokeWidth={1.4} />
                </div>
                <p className="text-[16px] font-light text-[#262626]">
                  {dict.contact.sentConfirm}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[1.6px] text-[#6f6f6f] mb-2">
                    {dict.contact.formName}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-[48px] px-3.5 border border-[#e5e5e5] focus:border-[#262626] focus:outline-none text-[14px] text-[#262626]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[1.6px] text-[#6f6f6f] mb-2">
                    {dict.contact.formEmail}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-[48px] px-3.5 border border-[#e5e5e5] focus:border-[#262626] focus:outline-none text-[14px] text-[#262626]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[1.6px] text-[#6f6f6f] mb-2">
                    {dict.contact.formBranch}
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full h-[48px] px-3.5 border border-[#e5e5e5] bg-white focus:border-[#262626] focus:outline-none text-[14px] text-[#262626]"
                  >
                    {BOUTIQUES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name[locale]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[1.6px] text-[#6f6f6f] mb-2">
                    {dict.contact.formMessage}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3.5 border border-[#e5e5e5] focus:border-[#262626] focus:outline-none text-[14px] text-[#262626]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-[46px] px-10 bg-[#262626] text-white text-[12px] uppercase tracking-[2px] hover:bg-[#e5e5e5] hover:text-[#262626] transition-colors cursor-pointer"
                >
                  {dict.contact.send}
                </button>
              </form>
            )}
          </div>

          {/* Direct Desks */}
          <div className="lg:col-span-5 space-y-5">
            {BOUTIQUES.slice(0, 2).map((b) => (
              <div
                key={b.id}
                className="p-6 bg-[#fafafa] border border-[#f2f2f2] space-y-3"
              >
                <p className="text-[11px] uppercase tracking-[1.8px] text-[#8d8277]">
                  {b.city[locale]}
                </p>
                <h2 className="text-[18px] font-normal text-[#262626]">
                  {b.name[locale]}
                </h2>
                <p className="text-[13px] font-light text-[#6f6f6f] flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.3} />
                  <span>{b.address[locale]}</span>
                </p>
                <a
                  href={b.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[1.6px] text-[#262626] pt-2 border-b border-[#262626] pb-1 hover:opacity-65"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.4} />
                  <span dir="ltr">{b.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer locale={locale} dict={dict} />
    </div>
  );
}
