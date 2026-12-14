"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides, site } from "@/lib/site";
import { Img } from "./Img";
import { Arrow, Check, Phone } from "./Icon";

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6500);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const s = heroSlides[i];

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {heroSlides.map((sl, k) => (
        <div key={k} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} aria-hidden={k !== i}>
          <Img src={sl.image} alt="" className={`h-full w-full ${k === i ? "kenburns" : ""}`} priority={k === 0} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
      <div className="grid-lines absolute inset-0" />

      <div className="container-x relative grid min-h-[600px] items-center gap-10 pb-28 pt-14 md:min-h-[680px] lg:grid-cols-[1.25fr_1fr] lg:pb-36">
        <div key={i} className="animate-pop">
          <span className="eyebrow light">{s.kicker}</span>
          <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[4rem]">
            {s.title[0]}<br /><span className="text-accent">{s.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{s.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-primary">Get a free site visit <Arrow /></Link>
            <a href={`tel:+91${site.contacts[0].phone}`} className="btn btn-outline text-white"><Phone /> +91 {site.contacts[0].phone}</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-white/85">
            {["GST-registered firm", "Stage-wise payments", "Weekly photo updates"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-5 w-5 text-accent" />{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex items-center gap-3">
            {heroSlides.map((_, k) => (
              <button key={k} type="button" aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-10 bg-accent" : "w-5 bg-white/40 hover:bg-white/70"}`} />
            ))}
            <span className="ml-2 font-display text-sm text-white/60">0{i + 1} / 0{n}</span>
          </div>
        </div>

        <div className="hidden justify-end lg:flex">
          <div className="w-80 rounded-lg bg-white p-6 text-ink shadow-2xl">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />On site now</span>
              <span>Sector 72</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-navy-900">G+3 Builder Floor</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand"><div className="h-full w-[72%] rounded-full bg-accent" /></div>
            <p className="mt-2 text-sm text-muted">3rd slab cast · brickwork in progress</p>
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
              {[["24", "Workers"], ["142", "Days"], ["72%", "Done"]].map(([a, b]) => (
                <div key={b}><p className="font-display text-xl font-extrabold text-navy-900">{a}</p><p className="text-xs text-muted">{b}</p></div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
