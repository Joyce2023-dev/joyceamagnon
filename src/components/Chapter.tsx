"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useLang } from "./Providers";

type Props = { id: string; no: number; title: string; intro: string; children: ReactNode };

export function Chapter({ id, no, title, intro, children }: Props) {
  const { t } = useLang();
  return (
    <section id={id} className="chapter">
      <div className="wrap">
        <motion.header
          className="chapter-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="chapter-no">{t.ui.chapter} {no}</p>
          <h2>{title}</h2>
          <p className="chapter-intro">{intro}</p>
        </motion.header>
        {children}
      </div>
    </section>
  );
}
