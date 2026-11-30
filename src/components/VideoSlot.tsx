"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Film } from "lucide-react";
import { useLang } from "./Providers";

type Status = "checking" | "ready" | "missing";

type Props = { src: string; className?: string; fallback?: ReactNode };

/** Affiche l'animation Blender (mp4) si elle existe, sinon le repli (scène 3D ou emplacement réservé). */
export function VideoSlot({ src, className = "", fallback }: Props) {
  const [status, setStatus] = useState<Status>("checking");
  const { t } = useLang();

  useEffect(() => {
    let cancelled = false;
    fetch(src, { method: "HEAD" })
      .then((res) => {
        const isVideo = (res.headers.get("content-type") ?? "").startsWith("video");
        if (!cancelled) setStatus(res.ok && isVideo ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div className={`video-slot ${className}`}>
      {status === "ready" && (
        <video src={src} autoPlay muted loop playsInline onError={() => setStatus("missing")} />
      )}
      {status === "missing" &&
        (fallback ?? (
          <div className="video-empty">
            <Film size={28} />
            <span>{t.ui.video}</span>
            <code>public{src}</code>
          </div>
        ))}
    </div>
  );
}