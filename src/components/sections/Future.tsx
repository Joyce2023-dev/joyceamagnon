"use client";
import { VIDEOS } from "@/lib/sections";
import { Chapter } from "../Chapter";
import { useLang } from "../Providers";
import { VideoSlot } from "../VideoSlot";

export function Future() {
  const { t } = useLang();
  const f = t.future;
  return (
    <Chapter id="demain" no={5} title={f.title} intro={f.intro}>
      <ol className="phases">
        {f.phases.map((p, i) => (
          <li key={p.name} className={i === 0 ? "phase is-now" : "phase"}>
            <span className="weeks">{p.weeks}</span>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            {i === 0 && <span className="badge">{t.ui.status}</span>}
          </li>
        ))}
      </ol>
      <p className="goal">{f.goal}</p>

      <div className="claylab">
        <VideoSlot src={VIDEOS.future} className="wide" />
        <div>
          <h3>{f.claylab.name}</h3>
          <p className="tag">{f.claylab.tag}</p>
          <p>{f.claylab.text}</p>
          <p className="motto">{f.claylab.motto}</p>
        </div>
      </div>
    </Chapter>
  );
}
