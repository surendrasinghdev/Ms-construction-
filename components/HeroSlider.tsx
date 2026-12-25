"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IMG, WORK, heroSlides, site } from "@/lib/site";
import { Img } from "./Img";
import { Arrow, Check, Phone, Pin } from "./Icon";

const SLIDE_MS = 6500;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const s = heroSlides[i];

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Photos */}
      {heroSlides.map((sl, k) => (
        <div key={k} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} aria-hidden={k !== i}>
          <Img src={sl.image} alt="" className={`h-full w-full ${k === i ? "kenburns" : ""}`} priority={k === 0} />
        </div>
      ))}
      {/* Light overlays: photo stays visible, text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/45 via-navy-950/70 to-navy-950 lg:bg-gradient-to-r lg:from-navy-950/90 lg:via-navy-950/55 lg:to-navy-950/0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950/80 to-transparent" />

      <div className="container-x relative grid items-center gap-10 pb-24 pt-8 sm:pb-28 sm:pt-16 md:min-h-[680px] lg:min-h-[720px] lg:grid-cols-[1.2fr_1fr] lg:pb-32 lg:pt-14">
        <div key={i} className="animate-pop [text-shadow:0_2px_18px_rgba(8,26,44,.55)]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] sm:px-3.5 sm:py-1.5 sm:text-xs sm:tracking-[0.14em] text-white ring-1 ring-white/20 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />{s.kicker}
          </span>
          <h1 className="mt-4 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:mt-5 sm:text-5xl lg:text-[4rem]">
            {s.title[0]}<br /><span className="text-accent-light">{s.title[1]}</span>
          </h1>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/90 sm:mt-6 sm:text-lg">{s.text}</p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3 [text-shadow:none]">
            <Link href="/contact/" className="btn btn-primary px-4 sm:px-[1.4rem]">Get a free site visit <Arrow /></Link>
            <a href={`tel:+91${site.contacts[0].phone}`} className="btn border-[1.5px] border-white/70 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 px-4 sm:px-[1.4rem]"><Phone /> <span className="sm:hidden">Call Now</span><span className="hidden sm:inline">+91 {site.contacts[0].phone}</span></a>
          </div>
          <a href={`tel:+91${site.contacts[0].phone}`} className="group mt-5 inline-flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-1.5 pr-5 ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/15 sm:mt-7 [text-shadow:none]">
            <span className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={WORK.owner} alt="Madhav Singh, Proprietor of M S Construction" className="h-12 w-12 rounded-full object-cover ring-2 ring-accent-light sm:h-14 sm:w-14" />
              <span className="absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-white ring-2 ring-navy-950"><Check className="h-3 w-3" /></span>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[0.95rem] font-bold text-white sm:text-base">Madhav Singh <span className="text-xs font-semibold text-accent-light sm:text-sm">· Proprietor</span></span>
              <span className="mt-0.5 block text-xs text-white/80 sm:text-sm"><span className="sm:hidden">Checks every site personally</span><span className="hidden sm:inline">Personally checks every site - talk to me directly</span></span>
            </span>
          </a>
          <ul className="mt-6 hidden flex-wrap sm:flex gap-x-5 gap-y-1.5 text-sm text-white sm:mt-8 sm:gap-x-6 sm:gap-y-2 sm:text-[0.95rem]">
            {["GST-registered firm", "Stage-wise payments", "Weekly photo updates"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-5 w-5 text-accent-light" />{t}</li>
            ))}
          </ul>
          {/* desktop: slide photo thumbnails */}
          <div className="mt-10 hidden gap-3 lg:flex [text-shadow:none]">
            {heroSlides.map((sl, k) => (
              <button key={k} type="button" onClick={() => setI(k)} aria-label={`Show ${sl.label}`}
                className={`group relative h-16 w-28 overflow-hidden rounded-lg text-left ring-2 transition-all ${k === i ? "ring-accent" : "ring-white/20 opacity-75 hover:opacity-100"}`}>
                <Img src={sl.image.map((u) => u.replace(/w=\d+/, "w=300"))} alt="" className="h-full w-full" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
                <span className="absolute bottom-1.5 left-2 text-xs font-bold">{sl.label}</span>
                {k === i && !paused && <span className="absolute bottom-0 left-0 h-0.5 bg-accent" style={{ animation: `grow ${SLIDE_MS}ms linear forwards` }} />}
              </button>
            ))}
          </div>
          {/* mobile slide dots */}
          <div className="mt-6 flex items-center gap-3 sm:mt-8 lg:hidden">
            {heroSlides.map((_, k) => (
              <button key={k} type="button" aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} aria-current={k === i} className="grid h-11 place-items-center px-1"><span className={`block h-1.5 rounded-full transition-all ${k === i ? "w-10 bg-accent" : "w-5 bg-white/50"}`} /></button>
            ))}
          </div>
        </div>

        {/* Desktop: recent project photo + live site card */}
        <div className="relative hidden h-[480px] lg:block">
          <figure className="absolute right-10 top-0 w-[330px] rotate-[3deg] rounded-md bg-white p-3 pb-4 text-ink shadow-[0_30px_60px_-15px_rgba(0,0,0,.6)] transition-transform duration-500 hover:rotate-0">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <Img src={IMG.house3} alt="Builder floor handed over in Sector 44, Noida" className="h-full w-full" />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-navy-900"><Pin className="h-4 w-4 text-accent" />Builder floor, Sector 44 Noida</span>
              <span className="text-xs text-muted">Handed over</span>
            </figcaption>
          </figure>
          <div className="absolute -bottom-2 left-0 w-72 rounded-lg bg-white p-5 text-ink shadow-2xl">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />On site now</span>
              <span>Sector 72</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-navy-900">G+3 Builder Floor</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand"><div className="h-full w-[72%] rounded-full bg-accent" /></div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
              {[["24", "Workers"], ["142", "Days"], ["72%", "Done"]].map(([a, b]) => (
                <div key={b}><p className="font-display text-lg font-extrabold text-navy-900">{a}</p><p className="text-xs text-muted">{b}</p></div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
