"use client";
import { ExternalLink } from "lucide-react";
import { Chapter } from "../Chapter";
import { useLang } from "../Providers";

export function Projects() {
  const { t } = useLang();
  const p = t.projects;
  return (
    <Chapter id="projets" no={4} title={p.title} intro={p.intro}>
      <ul className="cards">
        {p.items.map((it) => (
          <li key={it.name} className="card">
            <span className="kind">{it.kind}</span>
            <h3>{it.name}</h3>
            <p>{it.text}</p>
            <div className="card-foot">
              {it.wip && <span className="badge">{t.ui.soon}</span>}
              {it.url && (
                <a href={it.url} target="_blank" rel="noopener noreferrer">
                  {t.ui.visit}<ExternalLink size={15} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
