export type Language = "en" | "bn";

export type AppointmentType = "chamber" | "online";

export interface Service {
  id: string;
  icon: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  feeFrom: number;
}

export interface ChamberInfo {
  id: string;
  name: Record<Language, string>;
  address: Record<Language, string>;
  days: Record<Language, string>;
  time: Record<Language, string>;
  fee: number;
}

export interface Review {
  id: string;
  name: Record<Language, string>;
  treatment: Record<Language, string>;
  comment: Record<Language, string>;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export interface Appointment {
  id: string;
  serialNo: number;
  type: AppointmentType;
  date: string; // YYYY-MM-DD
  slot: string; // e.g. "5:00 PM"
  patientName: string;
  age: number;
  mobile: string;
  problem: string;
  createdAt: string;
}