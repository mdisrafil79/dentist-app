"use client";
import { useLanguage } from "@/context/LanguageContext";
import { reviews } from "@/data/doctor";
import SectionHeading from "./SectionHeading";

export default function Reviews() {
  const { lang, t } = useLanguage();
  return (
    <section id="reviews" className="bg-white py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title={t.reviews.title} subtitle={t.reviews.subtitle} />
        <div className="grid gap-3 sm:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-2xl bg-[#f5faf9] p-4">
              <p className="text-sm tracking-wide text-amber-500" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">“{r.comment[lang]}”</p>
              <div className="mt-3 border-t border-teal-100 pt-2">
                <p className="text-sm font-bold">{r.name[lang]}</p>
                <p className="text-xs text-teal-700">{r.treatment[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}