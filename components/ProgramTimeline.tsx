"use client";

import { useState } from "react";
import { Rich } from "@/lib/rich";

type Stage = { key: string; when: string; title: string; body: string };

/** The year at a glance. Click or arrow through the four stages. */
export function ProgramTimeline({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const current = stages[active];

  return (
    <div>
      <div role="tablist" aria-label="The LEADButte year" className="relative grid grid-cols-4"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setActive((a) => Math.min(a + 1, stages.length - 1));
          if (e.key === "ArrowLeft") setActive((a) => Math.max(a - 1, 0));
        }}>
        <div aria-hidden className="absolute left-0 right-0 top-[11px] h-px bg-ink/20" />
        <div aria-hidden className="absolute left-0 top-[11px] h-[2px] bg-navy transition-all duration-500 ease-out"
          style={{ width: `${(active / (stages.length - 1)) * 100}%` }} />
        {stages.map((s, i) => (
          <button key={s.key} role="tab" aria-selected={i === active} aria-controls="stage-panel" tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`group relative flex flex-col items-start gap-4 pr-2 text-left ${i === stages.length - 1 ? "items-end text-right" : ""}`}>
            <span className={`relative z-10 h-[23px] w-[23px] rounded-full border-2 transition-colors duration-300 ${i <= active ? "border-navy bg-navy" : "border-ink/30 bg-paper group-hover:border-navy"}`}>
              {i === active && <span className="absolute inset-[5px] rounded-full bg-gold" />}
            </span>
            <span className={`font-heading text-base leading-tight sm:text-2xl ${i === active ? "text-ink" : "text-ink/50 group-hover:text-ink"}`}>{s.title}</span>
          </button>
        ))}
      </div>

      <div id="stage-panel" role="tabpanel" className="mt-12 grid gap-6 border-t border-ink/15 pt-10 lg:grid-cols-12" key={current.key}>
        <p className="label lg:col-span-3"><Rich text={current.when} /></p>
        <div className="lg:col-span-8">
          <h3 className="text-3xl font-medium sm:text-4xl">{current.title}</h3>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/75">{current.body}</p>
        </div>
      </div>
    </div>
  );
}
