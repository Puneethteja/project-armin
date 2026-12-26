import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Noto_Serif_Devanagari,
  Athiti,
  Bakbak_One,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

const athiti = Athiti({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-athiti",
  display: "swap",
});

const bakbakOne = Bakbak_One({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-bakbak",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NITRUTSAV 2026 | About Us",
  description:
    "NITRUTSAV 2026 — A celebration of Indian Maximalism, culture, creativity, and chaos at NIT Rourkela.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${notoSerifDevanagari.variable} ${athiti.variable} ${bakbakOne.variable}`}
    >
      <body className="min-h-screen bg-[#F5E6C4] font-sans text-[#231815] antialiased">
        {children}
      </body>
    </html>
  );
}
