import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Cairo } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FUTURIX Group - For What Comes Next",
  description:
    "FUTURIX is an integrated company for professional learning, consulting, owned platforms, applications, web services, and digital products.",
  keywords: [
    "FUTURIX",
    "FUTURIX Group",
    "Academy",
    "Consulting",
    "FUTURIX Platforms",
    "Applications",
    "Platforms",
    "Digital Products",
    "futurixgroup.com",
  ],
  authors: [{ name: "FUTURIX Group" }],
  metadataBase: new URL("https://futurixgroup.com"),
  openGraph: {
    title: "FUTURIX Group - For What Comes Next",
    description: "Professional learning, consulting, owned platforms, applications, web services, and digital products.",
    url: "https://futurixgroup.com",
    siteName: "FUTURIX Group",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${plusJakarta.variable} ${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="font-arabic min-h-full flex flex-col bg-navy-950 text-slate-100 selection:bg-teal-500/20 selection:text-teal-300 transition-colors duration-300">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
