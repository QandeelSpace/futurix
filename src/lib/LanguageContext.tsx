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
  lang: "ar",
  setLang: () => {},
  dir: "rtl",
  isAr: true,
});

const getInitialLang = (): Lang => {
  if (typeof window === "undefined") return "ar";
  const saved = localStorage.getItem("lang");
  return saved === "en" || saved === "ar" ? saved : "ar";
};

const applyLang = (l: Lang) => {
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("font-arabic", l === "ar");
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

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
