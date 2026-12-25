"use client";
import { useEffect, useState } from "react";
import { gallery } from "@/lib/site";
import { Img } from "./Img";

export function Gallery({ count = gallery.length }: { count?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.slice(0, count);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => ((o ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((o) => ((o ?? 0) - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open, items.length]);
  return (
    <>
      <div className="grid grid-flow-dense auto-rows-[96px] grid-cols-3 gap-2 sm:auto-rows-[140px] md:auto-rows-[200px] md:grid-cols-4 md:gap-3">
        {items.map((src, k) => (
          <button key={k} type="button" onClick={() => setOpen(k)} aria-label={`Open photo ${k + 1}`}
            className={`group relative overflow-hidden rounded-lg ${k === 0 ? "col-span-2 row-span-2" : ""} ${[7, 12, 3].slice(0, (4 - ((items.length + 3) % 4)) % 4).includes(k) ? "md:col-span-2" : ""}`}>
            <Img src={src} alt={`Site photo ${k + 1}`} className="h-full w-full transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 grid place-items-center bg-navy-950/0 text-2xl md:text-3xl text-white opacity-0 transition-all group-hover:bg-navy-950/50 group-hover:opacity-100">+</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <Img src={items[open].map((u) => u.replace("w=1600", "w=2000"))} alt={`Site photo ${open + 1}`} className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain" />
          <button type="button" aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white">✕</button>
          <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-white">‹</button>
          <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-white">›</button>
        </div>
      )}
    </>
  );
}
