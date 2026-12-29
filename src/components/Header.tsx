"use client";
import { useLanguage } from "@/context/LanguageContext";
import { doctor } from "@/data/doctor";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const links = [
    { href: "#home", label: t.nav.home }, { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services }, { href: "#chamber", label: t.nav.chamber },
    { href: "#reviews", label: t.nav.reviews }, { href: "#faq", label: t.nav.faq },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-teal-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-base text-white">✦</span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-base font-bold text-teal-950">{doctor.clinic[lang]}</span>
            <span className="block text-xs text-slate-500">{t.footer.desc}</span>
          </span>
        </a>
        <nav className="hidden items-center gap-2 text-xs font-medium text-teal-950 sm:flex lg:gap-4 lg:text-sm">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-teal-600">{l.label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex rounded-full border border-teal-100 bg-white p-0.5 text-xs font-semibold">
            <button onClick={() => setLang("en")} className={`rounded-full px-2.5 py-1 ${lang === "en" ? "bg-teal-700 text-white" : "text-teal-800"}`}>EN</button>
            <button onClick={() => setLang("bn")} className={`rounded-full px-2.5 py-1 ${lang === "bn" ? "bg-teal-700 text-white" : "text-teal-800"}`}>বাংলা</button>
          </div>
          <a href="#appointment" className="hidden rounded-full bg-teal-700 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-teal-800 sm:block lg:text-sm">♧ {t.nav.book}</a>
        </div>
      </div>
    </header>
  );
}