"use client";
import { Mail, MessageCircle, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { LINKS } from "@/lib/content";
import { Chapter } from "../Chapter";
import { useLang } from "../Providers";

export function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const wa = `https://wa.me/${LINKS.whatsapp}?text=${encodeURIComponent(c.waText)}`;
  return (
    <Chapter id="contact" no={6} title={c.title} intro={c.text}>
      <div className="actions center">
        <a className="btn" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />{c.wa}</a>
        <a className="btn ghost" href={`mailto:${LINKS.email}`}><Mail size={18} />{c.mail}</a>
        <a className="btn ghost" href={LINKS.comeup} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} />{c.comeup}</a>
      </div>
      <footer className="footer">© {year} Joyce Clay Amagnon</footer>
    </Chapter>
  );
}
