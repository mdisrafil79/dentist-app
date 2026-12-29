"use client";
import { startTransition, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { AppointmentType, Appointment as Appt } from "@/types";
import { getSlots, isPreBooked, nextDays } from "@/lib/slots";
import SectionHeading from "./SectionHeading";

export default function Appointment() {
  const { lang, t } = useLanguage();
  const [days, setDays] = useState<ReturnType<typeof nextDays>>([]);
  const [type, setType] = useState<AppointmentType>("chamber");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [form, setForm] = useState({ name: "", age: "", mobile: "", problem: "" });
  const [bookings, setBookings] = useState<Appt[]>([]);
  const [confirmed, setConfirmed] = useState<Appt | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const availableDays = nextDays(7);
    startTransition(() => {
      setDays(availableDays);
      setDate(availableDays.find((day) => !day.isFriday)?.date ?? "");
    });
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("appointments");
    if (saved) {
      startTransition(() => setBookings(JSON.parse(saved)));
    }
  }, []);

  const isBooked = (s: string) =>
    isPreBooked(date, s) || bookings.some((b) => b.date === date && b.slot === s && b.type === type);

  const submit = () => {
    if (!date || !slot || !form.name || !form.age || !form.mobile) {
      setError(t.appointment.fillAll);
      return;
    }
    const appt: Appt = {
      id: Date.now().toString(),
      serialNo: bookings.filter((b) => b.date === date && b.type === type).length + 1,
      type, date, slot,
      patientName: form.name, age: Number(form.age), mobile: form.mobile, problem: form.problem,
      createdAt: new Date().toISOString(),
    };
    const updated = [...bookings, appt];
    setBookings(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setConfirmed(appt);
    setError("");
  };

  if (confirmed) {
    return (
      <section id="appointment" className="bg-[#f7fbfa] py-10 md:py-12">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="rounded-3xl bg-white p-6 shadow-lg md:p-8">
            <span className="text-6xl">✅</span>
            <h2 className="text-2xl font-bold mt-3">{t.appointment.success}</h2>
            <div className="bg-teal-50 rounded-2xl p-5 mt-5 text-left space-y-2">
              <p><b>{t.appointment.serial}:</b> {confirmed.serialNo}</p>
              <p><b>{t.appointment.name}:</b> {confirmed.patientName}</p>
              <p><b>{t.appointment.type}:</b> {confirmed.type === "chamber" ? t.appointment.chamber : t.appointment.online}</p>
              <p><b>{t.appointment.date}:</b> {confirmed.date}</p>
              <p><b>{t.appointment.time}:</b> {confirmed.slot}</p>
            </div>
            <button onClick={() => { setConfirmed(null); setSlot(""); setForm({ name: "", age: "", mobile: "", problem: "" }); }}
              className="mt-6 bg-teal-600 text-white font-semibold px-6 py-3 rounded-full">{t.appointment.again}</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="bg-[#f7fbfa] py-10 md:py-12">
      <div className="mx-auto max-w-2xl px-4">
        <div className="text-center">
          <SectionHeading title={t.appointment.title} subtitle={t.appointment.subtitle} />
        </div>
        <div className="space-y-5 rounded-3xl bg-white p-4 shadow-lg sm:p-6 md:p-7">
          <div>
            <h3 className="mb-2 text-base font-bold">{t.appointment.step1}</h3>
            <div className="grid grid-cols-2 gap-2">
              {(["chamber", "online"] as AppointmentType[]).map((tp) => (
                <button key={tp} onClick={() => { setType(tp); setSlot(""); }}
                  className={`rounded-xl border px-3 py-3 text-left text-sm font-semibold ${type === tp ? "border-teal-700 bg-[#eaf5f2] text-teal-950" : "border-teal-100 bg-white text-teal-800 hover:border-teal-400"}`}>
                  <span className="mr-2">{tp === "chamber" ? "♧" : "▣"}</span>{tp === "chamber" ? t.appointment.chamber : t.appointment.online}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-base font-bold">{t.appointment.step2}</h3>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 sm:gap-2">
              {days.map((d) => (
                <button key={d.date} disabled={d.isFriday} onClick={() => { setDate(d.date); setSlot(""); }}
                  className={`rounded-xl border px-1 py-2 text-center ${d.isFriday ? "border-slate-100 bg-slate-50 text-slate-400" : date === d.date ? "border-teal-700 bg-teal-700 text-white" : "border-teal-100 hover:border-teal-400"}`}>
                  <span className="block text-xs">{lang === "bn" ? d.dayNameBn : d.dayNameEn}</span>
                  <span className="block text-lg font-bold">{d.dayNum}</span>
                  <span className="block text-xs">{d.isFriday ? t.appointment.closed : lang === "bn" ? d.monthBn : d.monthEn}</span>
                </button>
              ))}
            </div>
          </div>

          {date && (
            <div>
              <h3 className="mb-2 text-base font-bold">{t.appointment.step3}</h3>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-2">
                {getSlots(type).map((s) => (
                  <button key={s} disabled={isBooked(s)} onClick={() => setSlot(s)}
                    className={`rounded-xl border px-2 py-2.5 text-sm font-medium ${isBooked(s) ? "border-slate-100 bg-slate-50 text-slate-400 line-through" : slot === s ? "border-teal-700 bg-teal-700 text-white" : "border-teal-100 hover:border-teal-400"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2 text-base font-bold">{t.appointment.step4}</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              <input aria-label={t.appointment.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={`${t.appointment.name} (${t.appointment.namePh})`} className="min-w-0 rounded-xl border border-teal-100 bg-[#f7fbfa] px-3 py-3 text-sm outline-none focus:border-teal-500" />
              <input aria-label={t.appointment.age} type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder={t.appointment.age} className="min-w-0 rounded-xl border border-teal-100 bg-[#f7fbfa] px-3 py-3 text-sm outline-none focus:border-teal-500" />
              <input aria-label={t.appointment.mobile} value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder={`${t.appointment.mobile} (${t.appointment.mobilePh})`} className="min-w-0 rounded-xl border border-teal-100 bg-[#f7fbfa] px-3 py-3 text-sm outline-none focus:border-teal-500" />
              <textarea aria-label={t.appointment.problem} value={form.problem} onChange={(e) => setForm({ ...form, problem: e.target.value })} placeholder={`${t.appointment.problem} (${t.appointment.problemPh})`} rows={2} className="min-w-0 resize-y rounded-xl border border-teal-100 bg-[#f7fbfa] px-3 py-3 text-sm outline-none focus:border-teal-500" />
            </div>
          </div>

          {error && <p className="text-red-600 font-medium">{error}</p>}
          <button onClick={submit} className="w-full rounded-full bg-teal-700 py-3.5 text-base font-bold text-white shadow-md hover:bg-teal-800">{t.appointment.confirm}</button>
          <p className="text-center text-xs leading-5 text-slate-500">{t.appointment.note}</p>
        </div>
      </div>
    </section>
  );
}