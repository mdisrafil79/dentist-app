"use client";
import { startTransition, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { doctor } from "@/data/doctor";

export default function Footer() {
  const { lang, t } = useLanguage();
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => setYear(new Date().getFullYear()));
  }, []);

  return (
    <footer className="bg-[#063e39] py-8 text-teal-100">
      <div className="mx-auto grid max-w-6xl gap-5 px-4 text-sm sm:grid-cols-3 sm:gap-4 lg:gap-8">
        <div>
          <p className="font-bold text-white">✦ {doctor.clinic[lang]}</p>
          <p className="mt-2 leading-5 text-teal-200">{t.hero.name} · {t.hero.degree}<br />{t.footer.desc} · {doctor.bmdc}</p>
        </div>
        <div>
          <p className="font-bold text-white">{t.footer.contact}</p>
          <p className="mt-2">⌖ {doctor.phone}</p>
          <p className="mt-1">✉ {doctor.email}</p>
        </div>
        <div>
          <p className="font-bold text-white">{t.chamber.title}</p>
          <p className="mt-2 text-teal-200">{t.hero.today}: {t.hero.todayTime}</p>
          <a href="#appointment" className="mt-2 inline-flex rounded-full bg-white px-3 py-1.5 font-bold text-teal-900 hover:bg-teal-50">{t.nav.book}</a>
        </div>
      </div>
      <p className="mt-6 border-t border-teal-800 pt-3 text-center text-xs text-teal-300">© {year ?? ""} {doctor.clinic[lang]}. {t.footer.rights}</p>
    </footer>
  );
}