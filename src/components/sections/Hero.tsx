"use client";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { LINKS } from "@/lib/content";
import { VIDEOS } from "@/lib/sections";
import { useLang } from "../Providers";
import { Hero3D } from "../Hero3D";
import { VideoSlot } from "../VideoSlot";

export function Hero() {
  const { t } = useLang();
  const h = t.hero;
  return (
    <section id="accueil" className="hero">
      <div className="wrap hero-grid">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <VideoSlot src={VIDEOS.hero} className="tall" fallback={<Hero3D />} />
        </motion.div>

        <motion.div className="hero-copy" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <h1>{h.name}</h1>
          <p className="role">{h.role}</p>
          <div className="glass">
            <p className="lead">{h.line1}</p>
            <p>{h.line2}</p>
            <div className="actions">
              <a className="btn" href="#racines">{h.cta}</a>
              <a className="icon-btn square" href={`mailto:${LINKS.email}`} aria-label="E-mail"><Mail size={20} /></a>
            </div>
          </div>
          <a href="#racines" className="scroll-hint">{h.scroll}<ArrowDown size={18} /></a>
        </motion.div>
      </div>
    </section>
  );
}
