"use client";
import { VIDEOS } from "@/lib/sections";
import { Chapter } from "../Chapter";
import { useLang } from "../Providers";
import { Roots3D } from "../Roots3D";
import { VideoSlot } from "../VideoSlot";

export function Roots() {
  const { t } = useLang();
  const r = t.roots;
  return (
    <Chapter id="racines" no={1} title={r.title} intro={r.intro}>
      <div className="split">
        <VideoSlot src={VIDEOS.roots} className="wide" fallback={<Roots3D />} />
        <div className="prose">
          {r.p.map((text) => <p key={text}>{text}</p>)}
          <dl className="facts">
            {r.facts.map((f) => (
              <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </Chapter>
  );
}
