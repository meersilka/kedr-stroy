import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "СК «Кедр» — строительство домов под ключ в Челябинске",
  description:
    "Строим каркасные дома, дома из бруса и газобетона под ключ. Собственное производство, гарантия 5 лет, фиксированная смета. Рассчитайте стоимость дома онлайн.",
  keywords: [
    "строительство домов",
    "каркасные дома",
    "дома под ключ",
    "дома из бруса",
    "Челябинск",
  ],
  openGraph: {
    title: "СК «Кедр» — дома под ключ, которым доверяют",
    description:
      "Каркасные дома, брус и газобетон под ключ. Фиксированная смета, гарантия 5 лет.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink">{children}</body>
    </html>
  );
}
