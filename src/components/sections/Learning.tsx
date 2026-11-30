"use client";
import { VIDEOS } from "@/lib/sections";
import { Chapter } from "../Chapter";
import { useLang } from "../Providers";
import { VideoSlot } from "../VideoSlot";

type Item = { when: string; title: string; place: string; text: string };

function Timeline({ label, items }: { label: string; items: Item[] }) {
  return (
    <div>
      <h3 className="col-title">{label}</h3>
      <ol className="timeline">
        {items.map((i) => (
          <li key={i.title + i.when}>
            <span className="when">{i.when}</span>
            <strong>{i.title}</strong>
            <span className="place">{i.place}</span>
            <p>{i.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Learning() {
  const { t } = useLang();
  const l = t.learning;
  return (
    <Chapter id="formation" no={2} title={l.title} intro={l.intro}>
      <VideoSlot src={VIDEOS.formation} className="banner" />
      <div className="two-col">
        <Timeline label={l.studies} items={l.study} />
        <Timeline label={l.missions} items={l.mission} />
      </div>
    </Chapter>
  );
}
