"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { LANGS } from "@/lib/content";
import { SECTIONS } from "@/lib/sections";
import { useActiveSection } from "@/lib/useActiveSection";
import { useLang } from "./Providers";

const IDS = SECTIONS.map((s) => s.id);

export function Header() {
  const { lang, setLang, t } = useLang();
  const { resolvedTheme, setTheme } = useTheme();
  const active = useActiveSection(IDS);

  return (
    <header className="topbar">
      <a href="#accueil" className="brand" aria-label="Joyce Clay Amagnon">JCA</a>

      <nav className="topnav" aria-label="Navigation principale">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={active === s.id ? "pill is-active" : "pill"}>
            {t.nav[s.key]}
          </a>
        ))}
      </nav>

      <div className="tools">
        <button
          className="icon-btn"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          aria-label={t.ui.theme}
          title={t.ui.theme}
        >
          <Sun size={18} className="show-dark" />
          <Moon size={18} className="show-light" />
        </button>
        <div className="lang" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? "is-on" : ""}>
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
