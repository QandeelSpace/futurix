"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import { imageAssets } from "@/lib/assets";
import { t, tx } from "@/lib/translations";
import { IconSun, IconMoon, IconMenu, IconX, IconArrowUpRight } from "./icons";

export default function Navbar() {
  const { lang, setLang, isAr } = useLang();
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme,    setTheme]    = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  const navLinks = [
    { name: tx(t.nav.home,      lang), href: "/" },
    { name: tx(t.nav.services,  lang), href: "/services" },
    { name: tx(t.nav.about,     lang), href: "/about" },
    { name: tx(t.nav.ecosystem, lang), href: "/academy" },
    { name: tx(t.nav.partners,  lang), href: "/partners" },
    { name: tx(t.nav.contact,   lang), href: "/contact" },
  ];

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5 md:py-7"}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <nav
            className={`flex items-center justify-between gap-4 rounded-2xl px-4 sm:px-5 md:px-6 py-3.5 md:py-4 transition-all duration-500 ${
              scrolled ? "bg-glass border-glass shadow-[0_8px_40px_rgba(0,0,0,0.35)]" : "bg-[#07111c]/70 border border-white/[0.06]"
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex min-w-0 items-center gap-3 group select-none">
              <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-black border border-white/10 shadow-[0_12px_34px_rgba(0,0,0,0.4)] ring-1 ring-white/5 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={imageAssets.logo}
                  alt="FUTURIX logo"
                  width={52}
                  height={52}
                  priority
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex min-w-0 flex-col leading-none">
                <span className="text-lg md:text-xl font-black tracking-[0.14em] text-white group-hover:text-teal-400 transition-colors duration-300">
                  FUTURIX
                </span>
                <span className="mt-1.5 hidden sm:block text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  {isAr ? "تعلم · انمو · تحوّل" : "Learn · Grow · Transform"}
                </span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className={`hidden lg:flex items-center ${isAr ? "gap-5" : "gap-6"}`}>
              {navLinks.map((l) => (
                <Link
                  key={l.name} href={l.href}
                  className="relative whitespace-nowrap text-[13px] font-medium text-slate-400 hover:text-white transition-colors duration-250 group py-1"
                >
                  {l.name}
                  <span className={`absolute inset-x-0 bottom-0 h-px bg-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ${isAr ? "origin-right" : "origin-left"}`} />
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              {/* Lang toggle */}
              <button
                onClick={() => setLang(isAr ? "en" : "ar")}
                aria-label="Toggle language"
                className="min-w-12 px-3 py-2 rounded-xl bg-white/5 border border-white/8 text-[12px] font-bold tracking-wider text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-250 select-none"
              >
                {isAr ? "EN" : "عربي"}
              </button>
              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2.5 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-250"
              >
                {theme === "dark" ? <IconSun className="w-4 h-4 text-teal-400" /> : <IconMoon className="w-4 h-4 text-teal-600" />}
              </button>
              {/* CTA */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[12px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white hover:shadow-[0_0_22px_rgba(20,184,166,0.35)] transition-all duration-250"
              >
                {tx(t.nav.cta, lang)}
                <IconArrowUpRight className={`w-3.5 h-3.5 ${isAr ? "-rotate-90" : ""}`} />
              </Link>
            </div>

            {/* Mobile controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button onClick={() => setLang(isAr ? "en" : "ar")} className="px-3 py-2 rounded-xl bg-white/5 border border-white/8 text-[11px] font-bold text-slate-400">
                {isAr ? "EN" : "عربي"}
              </button>
              <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-white/5 border border-white/8">
                {theme === "dark" ? <IconSun className="w-4 h-4 text-teal-400" /> : <IconMoon className="w-4 h-4 text-teal-600" />}
              </button>
              <button onClick={() => setIsOpen(!isOpen)} aria-label="Menu" className="p-2.5 rounded-xl bg-white/5 border border-white/8 text-slate-300">
                {isOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-navy-950/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-7 px-8 text-center lg:hidden"
          >
            {navLinks.map((l) => (
              <Link
                key={l.name} href={l.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-slate-300 hover:text-teal-400 transition-colors"
              >
                {l.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider bg-teal-500 text-white"
            >
              {tx(t.nav.cta, lang)} <IconArrowUpRight className={`w-4 h-4 ${isAr ? "-rotate-90" : ""}`} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
