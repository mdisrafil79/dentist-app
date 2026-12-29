"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { lang, t } = useLanguage();
  const numberLocale = lang === "bn" ? "bn-BD" : "en-US";
  return (
    <section id="home" className="bg-[#f5faf9]">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:grid-cols-2 sm:gap-6 sm:py-8 lg:gap-12 lg:py-10">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e7f4f1] px-3 py-1 text-sm font-semibold text-teal-800">✦ {t.hero.badge}</span>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-teal-950 sm:text-4xl lg:text-5xl">{t.hero.name}</h1>
          <p className="mt-1 text-base font-semibold text-teal-800">{t.hero.degree}</p>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">{t.hero.desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#appointment" className="rounded-full bg-teal-700 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800">✆ {t.hero.chamberBtn}</a>
            <a href="#appointment" className="rounded-full border border-teal-700 bg-white px-3 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50">▱ {t.hero.onlineBtn}</a>
          </div>
          <p className="mt-3 text-sm text-slate-600">◷ {t.hero.today}: {t.hero.todayTime}</p>
          <div className="mt-5 grid max-w-md grid-cols-3 gap-3 border-t border-teal-100 pt-4 text-center">
            <div><p className="text-xl font-bold text-teal-800">{(12).toLocaleString(numberLocale)}+</p><p className="text-xs text-slate-500">{t.hero.exp}</p></div>
            <div><p className="text-xl font-bold text-teal-800">{(15000).toLocaleString(numberLocale)}+</p><p className="text-xs text-slate-500">{t.hero.patients}</p></div>
            <div><p className="text-xl font-bold text-teal-800">{(4.9).toLocaleString(numberLocale)} ★</p><p className="text-xs text-slate-500">{t.hero.rating}</p></div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[440px]">
          <Image src="/images/doctor.png" alt={t.hero.name} width={560} height={700} className="h-[340px] w-full rounded-[2rem] border-4 border-white object-cover shadow-xl lg:h-[440px]" priority />
          <div className="absolute bottom-[-10px] left-4 rounded-xl bg-white px-4 py-2 shadow-lg">
            <p className="text-xs font-bold text-teal-900">♙ ১২+ {t.hero.exp}</p>
            <p className="text-xs text-slate-500">{t.hero.todayTime}</p>
          </div>
        </div>
      </div>
    </section>
  );
}