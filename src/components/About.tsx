"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { doctor } from "@/data/doctor";

export default function About() {
  const { lang, t } = useLanguage();
  return (
    <section id="about" className="bg-white py-10 md:py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 sm:grid-cols-2 sm:gap-5 lg:gap-8">
          <Image src="/images/treatment.jpg" alt={t.about.title} width={800} height={500} className="h-56 w-full rounded-2xl object-cover shadow-md lg:h-64" />
          <div>
            <h2 className="text-2xl font-bold text-teal-950 md:text-3xl">{t.about.title}</h2>
            <h3 className="mt-1 text-base font-bold text-teal-800">{t.hero.name} · {t.hero.degree}</h3>
            <p className="mt-2 text-sm leading-5 text-slate-600">{doctor.workplace[lang]} — {t.about.subtitle}.</p>
            <ul className="mt-3 space-y-2">
              {doctor.education.map((e, i) => (
                <li key={i} className="flex items-center gap-2 rounded-xl bg-[#f3f9f8] px-3 py-2 text-sm font-medium text-teal-900">
                  <span className="text-teal-700">{["♧", "♙", "▤"][i]}</span>{e[lang]}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs font-semibold text-slate-500">{doctor.bmdc}</p>
          </div>
      </div>
    </section>
  );
}