"use client";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { faqs } from "@/data/doctor";

export default function Faq() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState<string | null>("1");
  return (
    <section id="faq" className="bg-[#f5faf9] py-10 md:py-12">
      <div className="mx-auto max-w-xl px-4">
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold text-teal-950 md:text-3xl">{t.faq.title}</h2>
        </div>
        <div className="space-y-2">
          {faqs.map((f) => (
            <div key={f.id} className="overflow-hidden rounded-xl border border-[#d6e8e4] bg-white">
              <button aria-expanded={open === f.id} onClick={() => setOpen(open === f.id ? null : f.id)} className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold">
                {f.question[lang]}<span className="ml-3 text-teal-700">{open === f.id ? "⌃" : "⌄"}</span>
              </button>
              {open === f.id && <p className="px-4 pb-3 text-sm leading-6 text-slate-600">{f.answer[lang]}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}