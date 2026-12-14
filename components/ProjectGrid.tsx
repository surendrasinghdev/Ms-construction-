"use client";
import { useState } from "react";
import { projects } from "@/lib/site";
import { Img } from "./Img";
import { Pin } from "./Icon";

export function ProjectGrid({ limit }: { limit?: number }) {
  const types = ["All", ...Array.from(new Set(projects.map((p) => p.type)))];
  const [f, setF] = useState("All");
  const list = projects.filter((p) => f === "All" || p.type === f).slice(0, limit);
  return (
    <>
      <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist">
        {types.map((t) => (
          <button key={t} role="tab" aria-selected={f === t} type="button" onClick={() => setF(t)}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${f === t ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-navy-700"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <article key={p.title} className="group relative overflow-hidden rounded-lg bg-navy-900">
            <div className="aspect-[4/3.4] overflow-hidden">
              <Img src={p.image} alt={p.title} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
            <span className={`absolute left-4 top-4 rounded px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${p.status === "Ongoing" ? "bg-accent text-white" : "bg-white text-navy-900"}`}>{p.status}</span>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">{p.type} · {p.year}</p>
              <h3 className="mt-1.5 font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75"><Pin className="h-4 w-4" />{p.place}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
