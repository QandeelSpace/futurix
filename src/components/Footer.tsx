"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { imageAssets } from "@/lib/assets";
import { t, tx } from "@/lib/translations";
import { IconMail, IconArrowUpRight } from "@/components/icons";

const TwitterIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
const LinkedinIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const { lang } = useLang();
  const year = new Date().getFullYear();
  const f = t.footer;

  const navColumns = [
    {
      heading: tx(f.services_heading, lang),
      links: [
        { name: tx(t.services.areas[0].title, lang), href: "/services/education" },
        { name: tx(t.services.areas[1].title, lang), href: "/services/consulting" },
        { name: tx(t.services.areas[2].title, lang), href: "/services/development" },
        { name: tx(t.services.areas[3].title, lang), href: "/services/products" },
      ],
    },
    {
      heading: tx(f.company_heading, lang),
      links: [
        { name: tx(t.nav.about, lang),     href: "/about" },
        { name: tx(t.nav.ecosystem, lang), href: "/academy" },
        { name: tx(t.partners.label, lang),href: "/partners" },
        { name: tx(f.careers, lang),       href: "/contact" },
        { name: tx(t.nav.contact, lang),   href: "/contact" },
      ],
    },
    {
      heading: tx(f.legal_heading, lang),
      links: [
        { name: tx(f.privacy, lang),  href: "#" },
        { name: tx(f.terms, lang),    href: "#" },
      ],
    },
  ];

  return (
    <footer className="relative bg-[#050b13] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/25 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-16 border-b border-white/5">

          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3 select-none group">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-black border border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:scale-105">
                <Image
                  src={imageAssets.logo}
                  alt="FUTURIX logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-black tracking-[0.16em] text-white group-hover:text-teal-400 transition-colors">FUTURIX</span>
                <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-600">
                  {lang === "ar" ? "تعلم · انمو · تحوّل" : "Learn · Grow · Transform"}
                </span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 font-light leading-relaxed max-w-xs">
              {tx(f.tagline, lang)}
            </p>
            <a
              href="mailto:contact@futurixgroup.com"
              className="inline-flex items-center gap-2 text-[12px] text-slate-500 hover:text-teal-400 transition-colors"
            >
              <IconMail className="w-3.5 h-3.5" />
              contact@futurixgroup.com
            </a>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-1">
              {[
                { icon: <LinkedinIcon className="w-3.5 h-3.5" />, href: "#", label: "LinkedIn" },
                { icon: <TwitterIcon  className="w-3.5 h-3.5" />, href: "#", label: "Twitter" },
              ].map((s) => (
                <a
                  key={s.label} href={s.href} aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:border-teal-500/25 transition-all duration-250"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navColumns.map((col, cIdx) => (
            <div key={cIdx} className="flex flex-col gap-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-slate-600">{col.heading}</p>
              {col.links.map((l) => (
                <Link
                  key={l.name} href={l.href}
                  className="text-sm text-slate-500 hover:text-white transition-colors duration-200 flex items-center gap-0.5 group"
                >
                  {l.name}
                  <IconArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8 text-[12px] text-slate-600">
          <p>© {year} {tx(f.copyright, lang)}</p>
          <p>futurixgroup.com</p>
        </div>
      </div>
    </footer>
  );
}
