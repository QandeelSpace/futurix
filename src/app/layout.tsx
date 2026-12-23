import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Cairo } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";
import "./experience.css";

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
  description: "Futurix Group brings multidisciplinary technology expertise together for scoped software, security, quality, AI, cloud, data and enterprise engagements.",
  keywords: [
    "FUTURIX",
    "FUTURIX Group",
    "Software Engineering", "Cybersecurity", "Quality Engineering", "AI", "Cloud", "Data Engineering", "Technology Partnerships",
    "futurixgroup.com",
  ],
  authors: [{ name: "FUTURIX Group" }],
  robots: process.env.NEXT_PUBLIC_CONTENT_APPROVED === "true" ? { index: true, follow: true } : { index: false, follow: false },
  metadataBase: new URL("https://futurixgroup.com"),
  openGraph: {
    title: "FUTURIX Group - For What Comes Next",
    description: "One technology partner. Multidisciplinary expertise. End-to-end delivery.",
    url: "https://futurixgroup.com",
    siteName: "FUTURIX Group",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy-950 text-slate-100 selection:bg-teal-500/20 selection:text-teal-300 transition-colors duration-300">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
