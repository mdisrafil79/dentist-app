import { AppointmentType } from "@/types";

export function getSlots(type: AppointmentType): string[] {
  if (type === "chamber")
    return ["5:00 PM","5:20 PM","5:40 PM","6:00 PM","6:20 PM","6:40 PM","7:00 PM","7:20 PM","7:40 PM","8:00 PM","8:20 PM","8:40 PM"];
  return ["9:00 PM","9:20 PM","9:40 PM","10:00 PM","10:20 PM","10:40 PM"];
}

// উদাহরণ হিসেবে কিছু স্লট আগে থেকে বুক দেখানো
export function isPreBooked(date: string, slot: string): boolean {
  const hash = (date + slot).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return hash % 5 === 0;
}

export function nextDays(count = 7) {
  const days = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      date: d.toISOString().slice(0, 10),
      dayNameEn: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNameBn: d.toLocaleDateString("bn-BD", { weekday: "short" }),
      dayNum: d.getDate(),
      monthEn: d.toLocaleDateString("en-US", { month: "short" }),
      monthBn: d.toLocaleDateString("bn-BD", { month: "short" }),
      isFriday: d.getDay() === 5,
    });
  }
  return days;
}