import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind" });

export const metadata: Metadata = {
  title: "Dr. Tanvir Ahmed",
  description: "Oral & Dental Specialist. Book chamber serial or online consultation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className={hind.variable}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}