import { Service, ChamberInfo, Review, FaqItem } from "@/types";

export const doctor = {
  phone: "017******78",
  email: "dr.tanvir@brightsmile.com",
  clinic: { en: "Dr. Tanvir Ahmed", bn: "ডা. তানভীর আহমেদ" },
  bmdc: "BMDC Reg. No. 7845",
  workplace: {
    en: "Associate Professor, Dhaka Dental College & Hospital",
    bn: "সহযোগী অধ্যাপক, ঢাকা ডেন্টাল কলেজ ও হাসপাতাল",
  },
  education: [
    { en: "BDS – Dhaka Dental College", bn: "বিডিএস – ঢাকা ডেন্টাল কলেজ" },
    { en: "MDS (Prosthodontics) – BSMMU", bn: "এমডিএস (প্রস্থোডন্টিকস) – বিএসএমএমইউ" },
    { en: "Fellowship in Implantology – South Korea", bn: "ইমপ্লান্টোলজিতে ফেলোশিপ – দক্ষিণ কোরিয়া" },
  ],
};

export const services: Service[] = [
  { id: "1", icon: "🦷", title: { en: "Root Canal Treatment", bn: "রুট ক্যানেল চিকিৎসা" }, description: { en: "Painless single-visit root canal with rotary technology.", bn: "রোটারি প্রযুক্তিতে ব্যথাহীন এক ভিজিটেই রুট ক্যানেল।" }, feeFrom: 6000 },
  { id: "2", icon: "🔩", title: { en: "Dental Implant", bn: "ডেন্টাল ইমপ্লান্ট" }, description: { en: "Permanent replacement for missing teeth.", bn: "হারানো দাঁতের স্থায়ী বিকল্প।" }, feeFrom: 45000 },
  { id: "3", icon: "😁", title: { en: "Braces / Orthodontics", bn: "ব্রেসেস / অর্থোডন্টিকস" }, description: { en: "Straighten crooked teeth at any age.", bn: "যেকোনো বয়সে আঁকাবাঁকা দাঁত সোজা করুন।" }, feeFrom: 35000 },
  { id: "4", icon: "👑", title: { en: "Crown & Bridge", bn: "ক্রাউন ও ব্রিজ" }, description: { en: "Natural-looking zirconia crowns.", bn: "প্রাকৃতিক দেখতে জিরকোনিয়া ক্রাউন।" }, feeFrom: 8000 },
  { id: "5", icon: "✨", title: { en: "Teeth Whitening", bn: "দাঁত সাদা করা" }, description: { en: "Brighten your smile in one session.", bn: "এক সেশনেই উজ্জ্বল হাসি।" }, feeFrom: 10000 },
  { id: "6", icon: "🪥", title: { en: "Scaling & Polishing", bn: "স্কেলিং ও পলিশিং" }, description: { en: "Remove tartar, stains and bad breath.", bn: "পাথর, দাগ ও মুখের দুর্গন্ধ দূর করুন।" }, feeFrom: 2000 },
  { id: "7", icon: "🩺", title: { en: "Wisdom Tooth Surgery", bn: "আক্কেল দাঁতের সার্জারি" }, description: { en: "Safe surgical removal of impacted teeth.", bn: "নিরাপদে আটকে থাকা দাঁতের সার্জারি।" }, feeFrom: 7000 },
  { id: "8", icon: "🧒", title: { en: "Children Dentistry", bn: "শিশুদের দন্ত চিকিৎসা" }, description: { en: "Friendly, fear-free care for kids.", bn: "শিশুদের জন্য ভয়হীন বন্ধুসুলভ চিকিৎসা।" }, feeFrom: 1000 },
];

export const chambers: ChamberInfo[] = [
  {
    id: "1",
    name: { en: "Bright Smile Dental Care, Dhanmondi", bn: "ব্রাইট স্মাইল ডেন্টাল কেয়ার, ধানমন্ডি" },
    address: { en: "House 12, Road 5, Dhanmondi, Dhaka-1205", bn: "বাসা ১২, রোড ৫, ধানমন্ডি, ঢাকা-১২০৫" },
    days: { en: "Saturday – Thursday", bn: "শনিবার – বৃহস্পতিবার" },
    time: { en: "5:00 PM – 9:00 PM", bn: "বিকাল ৫টা – রাত ৯টা" },
    fee: 800,
  },
  {
    id: "2",
    name: { en: "Bright Smile Dental Care, Uttara", bn: "ব্রাইট স্মাইল ডেন্টাল কেয়ার, উত্তরা" },
    address: { en: "Sector 7, Uttara, Dhaka-1230", bn: "সেক্টর ৭, উত্তরা, ঢাকা-১২৩০" },
    days: { en: "Sunday, Tuesday, Thursday", bn: "রবিবার, মঙ্গলবার, বৃহস্পতিবার" },
    time: { en: "10:00 AM – 1:00 PM", bn: "সকাল ১০টা – দুপুর ১টা" },
    fee: 800,
  },
];

export const reviews: Review[] = [
  { id: "1", name: { en: "Farhana Islam", bn: "ফারহানা ইসলাম" }, treatment: { en: "Root Canal", bn: "রুট ক্যানেল" }, comment: { en: "Completely painless treatment. The doctor explained everything clearly.", bn: "সম্পূর্ণ ব্যথাহীন চিকিৎসা। ডাক্তার সবকিছু সুন্দরভাবে বুঝিয়ে দিয়েছেন।" }, rating: 5 },
  { id: "2", name: { en: "Md. Kamrul Hasan", bn: "মো. কামরুল হাসান" }, treatment: { en: "Dental Implant", bn: "ডেন্টাল ইমপ্লান্ট" }, comment: { en: "Got my implant done here. Feels just like a natural tooth.", bn: "এখান থেকে ইমপ্লান্ট করিয়েছি। একদম নিজের দাঁতের মতোই লাগে।" }, rating: 5 },
  { id: "3", name: { en: "Nusrat Jahan", bn: "নুসরাত জাহান" }, treatment: { en: "Braces", bn: "ব্রেসেস" }, comment: { en: "My teeth are perfectly straight now. Very caring doctor.", bn: "আমার দাঁত এখন একদম সোজা। ডাক্তার খুব যত্নশীল।" }, rating: 5 },
];

export const faqs: FaqItem[] = [
  { id: "1", question: { en: "What is the visit fee?", bn: "ভিজিট ফি কত?" }, answer: { en: "Chamber visit fee is 800 Tk. Online consultation fee is 600 Tk.", bn: "চেম্বারের ভিজিট ফি ৮০০ টাকা। অনলাইন পরামর্শের ফি ৬০০ টাকা।" } },
  { id: "2", question: { en: "Do I need to bring previous reports?", bn: "আগের রিপোর্ট নিয়ে আসতে হবে কি?" }, answer: { en: "Yes, please bring previous X-rays and prescriptions if available.", bn: "হ্যাঁ, থাকলে আগের এক্স-রে ও প্রেসক্রিপশন সঙ্গে নিয়ে আসুন।" } },
  { id: "3", question: { en: "Is root canal painful?", bn: "রুট ক্যানেল কি ব্যথার?" }, answer: { en: "No. We use modern anesthesia and rotary technology for painless treatment.", bn: "না। আমরা আধুনিক অ্যানেস্থেশিয়া ও রোটারি প্রযুক্তি ব্যবহার করি, তাই ব্যথা হয় না।" } },
  { id: "4", question: { en: "How does online consultation work?", bn: "অনলাইন পরামর্শ কীভাবে হয়?" }, answer: { en: "Book a serial, join the video call at your time, and get your prescription afterwards.", bn: "সিরিয়াল নিন, নির্ধারিত সময়ে ভিডিও কলে যোগ দিন, পরে প্রেসক্রিপশন পেয়ে যাবেন।" } },
  { id: "5", question: { en: "How long does treatment take?", bn: "চিকিৎসায় কত সময় লাগে?" }, answer: { en: "It depends on the treatment. The doctor will explain the expected time after an examination.", bn: "চিকিৎসার ধরন অনুযায়ী সময় ভিন্ন হয়। পরীক্ষা শেষে ডাক্তার সম্ভাব্য সময় জানিয়ে দেবেন।" } },
];