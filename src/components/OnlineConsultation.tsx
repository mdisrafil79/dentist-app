"use client";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function OnlineConsultation() {
  const { t } = useLanguage();
  const icons = ["📅", "🎥", "📄"];
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title={t.online.title} subtitle={t.online.subtitle} />
        <div className="grid gap-3 sm:grid-cols-3">
          {t.online.steps.map((s, i) => (
            <div key={i} className="relative rounded-2xl border border-[#d6e8e4] bg-white px-4 pb-4 pt-6 text-center">
              <span className="absolute left-1/2 top-[-11px] flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">{i + 1}</span>
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7f4f1] text-xl">{icons[i]}</span>
              <h3 className="mt-2 text-base font-bold">{s.title}</h3>
              <p className="mt-1 text-sm leading-5 text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}