"use client";
import { SECTIONS } from "@/lib/sections";
import { useActiveSection } from "@/lib/useActiveSection";
import { useLang } from "./Providers";

const IDS = SECTIONS.map((s) => s.id);

export function SideNav() {
  const { t } = useLang();
  const active = useActiveSection(IDS);
  return (
    <nav className="sidenav" aria-label="Sections">
      {SECTIONS.map(({ id, key, icon: Icon }) => (
        <a key={id} href={`#${id}`} title={t.nav[key]} aria-label={t.nav[key]} className={active === id ? "is-active" : ""}>
          <Icon size={20} />
        </a>
      ))}
    </nav>
  );
}
