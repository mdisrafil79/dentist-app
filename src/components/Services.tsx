"use client";
import { useLanguage } from "@/context/LanguageContext";
import { services } from "@/data/doctor";
import SectionHeading from "./SectionHeading";

export default function Services() {
  const { lang, t } = useLanguage();
  return (
    <section id="services" className="py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title={t.services.title} subtitle={t.services.subtitle} />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4 sm:gap-2">
          {services.map((s) => (
            <div key={s.id} className="rounded-2xl border border-[#d6e8e4] bg-white p-3.5 hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e7f4f1] text-lg">{s.icon}</span>
              <h3 className="mt-2 text-base font-bold">{s.title[lang]}</h3>
              <p className="mt-1 text-sm leading-5 text-slate-500">{s.description[lang]}</p>
              <p className="mt-2 border-t border-dashed border-teal-100 pt-2 text-sm font-semibold text-teal-800">{t.services.from} {s.feeFrom.toLocaleString(lang === "bn" ? "bn-BD" : "en-US")} {t.services.taka}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}