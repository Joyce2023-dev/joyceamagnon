"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { copy, type Copy, type Lang } from "@/lib/content";

type LangState = { lang: Lang; setLang: (l: Lang) => void; t: Copy };
const LangContext = createContext<LangState | null>(null);

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang doit être utilisé dans <Providers>");
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("FR");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && saved in copy) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <MotionConfig reducedMotion="user">
        <LangContext.Provider value={{ lang, setLang, t: copy[lang] }}>{children}</LangContext.Provider>
      </MotionConfig>
    </ThemeProvider>
  );
}
