import { Home, User, GraduationCap, Sparkles, Briefcase, Rocket, Mail, type LucideIcon } from "lucide-react";
import type { Copy } from "./content";
import { asset } from "./asset";

export const SECTIONS: { id: string; key: keyof Copy["nav"]; icon: LucideIcon }[] = [
  { id: "accueil", key: "home", icon: Home },
  { id: "racines", key: "roots", icon: User },
  { id: "formation", key: "learning", icon: GraduationCap },
  { id: "competences", key: "skills", icon: Sparkles },
  { id: "projets", key: "projects", icon: Briefcase },
  { id: "demain", key: "future", icon: Rocket },
  { id: "contact", key: "contact", icon: Mail },
];

/** Emplacements des animations Blender (mp4). Déposez les fichiers dans /public/videos. */
export const VIDEOS = {
  hero: asset("/videos/hero.mp4"),
  roots: asset("/videos/roots.mp4"),
  formation: asset("/videos/formation.mp4"),
  future: asset("/videos/future.mp4"),
} as const;