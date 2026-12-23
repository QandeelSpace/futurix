"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "ar";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "ltr" | "rtl";
  isAr: boolean;
}

const LanguageContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
  dir: "ltr",
  isAr: false,
});

const getInitialLang = (): Lang => {
  if (typeof window === "undefined") return "en";
  const saved = localStorage.getItem("lang");
  return saved === "en" || saved === "ar" ? saved : "en";
};

const applyLang = (l: Lang) => {
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("font-arabic", l === "ar");
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const id = window.setTimeout(() => setLangState(getInitialLang()), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    applyLang(lang);
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, dir: lang === "ar" ? "rtl" : "ltr", isAr: lang === "ar" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
