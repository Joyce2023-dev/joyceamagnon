"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Chapter } from "../Chapter";
import { useLang } from "../Providers";

export function Skills() {
  const { t } = useLang();
  const s = t.skills;
  const [active, setActive] = useState(0);
  const d = s.domains[active];

  return (
    <Chapter id="competences" no={3} title={s.title} intro={s.intro}>
      <div className="explorer">
        <div className="domain-list" role="tablist" aria-label={s.title}>
          {s.domains.map((dm, i) => (
            <button key={dm.name} role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
              {dm.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="domain-panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="summary">{d.summary}</p>
            <h4>{s.labels.does}</h4>
            <ul className="does">{d.does.map((x) => <li key={x}>{x}</li>)}</ul>
            <h4>{s.labels.tools}</h4>
            <div className="tags">{d.tools.map((x) => <span key={x}>{x}</span>)}</div>
            <h4>{s.labels.course}</h4>
            <div className="tags soft">{d.course.map((x) => <span key={x}>{x}</span>)}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="top">
        <h3>{s.top.title}</h3>
        <ul>{s.top.items.map((it) => <li key={it.n}><span>{it.n}</span><b>{it.g}</b></li>)}</ul>
      </div>
    </Chapter>
  );
}
