"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { chambers } from "@/data/doctor";
import SectionHeading from "./SectionHeading";

export default function Chamber() {
  const { lang, t } = useLanguage();
  return (
    <section id="chamber" className="bg-[#f5faf9] py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title={t.chamber.title} subtitle={t.chamber.subtitle} />
        <div className="grid gap-3 sm:grid-cols-3">
          <Image src="/images/clinic.jpg" alt={t.chamber.title} width={800} height={600} className="h-52 w-full rounded-2xl object-cover shadow-md md:h-full md:min-h-52" />
          {chambers.map((c) => (
            <div key={c.id} className="flex flex-col rounded-2xl border border-[#d6e8e4] bg-white p-4">
              <span className="mb-2 w-fit rounded-full bg-[#e7f4f1] px-2 py-0.5 text-xs font-semibold text-teal-800">{t.chamber.title}</span>
              <h3 className="text-base font-bold">{c.name[lang]}</h3>
              <p className="mt-1 text-sm text-slate-500">⌖ {c.address[lang]}</p>
              <p className="mt-2 text-sm text-slate-600">▦ {c.days[lang]}</p>
              <p className="mt-1 text-sm text-slate-600">◷ {c.time[lang]}</p>
              <p className="mt-auto pt-3 text-sm font-bold text-teal-800">{t.chamber.fee}: {c.fee.toLocaleString(lang === "bn" ? "bn-BD" : "en-US")} {t.services.taka}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#06433d] px-5 py-4 text-white">
          <div>
            <h3 className="text-base font-bold">{t.chamber.online}</h3>
            <p className="mt-1 text-sm text-teal-100">{t.chamber.onlineDesc}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold">{t.chamber.fee}: ৬০০ {t.services.taka}</span>
            <a href="#appointment" className="rounded-full bg-white px-3 py-2 text-sm font-bold text-teal-900 hover:bg-teal-50">{t.nav.book}</a>
          </div>
        </div>
      </div>
    </section>
  );
}