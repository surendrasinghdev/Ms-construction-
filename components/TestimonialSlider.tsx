"use client";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/site";

export function TestimonialSlider() {
  const [i, setI] = useState(0);
  const pages = Math.ceil(testimonials.length / 3);
  useEffect(() => { const t = setTimeout(() => setI((x) => (x + 1) % testimonials.length), 7000); return () => clearTimeout(t); }, [i]);
  const card = (t: (typeof testimonials)[number]) => (
    <figure key={t.name} className="flex h-full flex-col rounded-lg bg-white p-4 md:p-7 shadow-[0_1px_0_#ddd8cd]">
      <svg viewBox="0 0 32 32" className="h-6 w-6 text-accent/30 md:h-8 md:w-8" fill="currentColor" aria-hidden="true"><path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4zm16 0c-4.4 0-8 3.6-8 8v8h8v-8h-4c0-2.2 1.8-4 4-4z" /></svg>
      <div className="mt-2 flex gap-1 md:mt-3 text-accent" aria-label="5 out of 5">
        {Array.from({ length: 5 }).map((_, k) => <svg key={k} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" /></svg>)}
      </div>
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink md:mt-4 md:text-base">“{t.quote}”</blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-3.5 md:mt-6 md:pt-5">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 md:h-11 md:w-11 font-display font-bold text-white">{t.name[0]}</span>
        <span><span className="block font-semibold text-navy-900">{t.name}</span><span className="text-sm text-muted">{t.meta}</span></span>
      </figcaption>
    </figure>
  );
  return (
    <div>
      {/* mobile/tablet: one at a time */}
      <div className="lg:hidden">{card(testimonials[i])}</div>
      {/* desktop: three at a time */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-3">
        {[0, 1, 2].map((k) => card(testimonials[(Math.floor(i / 3) * 3 + k) % testimonials.length]))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3">
        <button type="button" aria-label="Previous" onClick={() => setI((x) => (x - 1 + testimonials.length) % testimonials.length)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white hover:border-navy-900">‹</button>
        <span className="hidden text-sm text-muted lg:inline">{Math.floor(i / 3) + 1} / {pages}</span>
        <span className="text-sm text-muted lg:hidden">{i + 1} / {testimonials.length}</span>
        <button type="button" aria-label="Next" onClick={() => setI((x) => (x + (typeof window !== "undefined" && window.innerWidth >= 1024 ? 3 : 1)) % testimonials.length)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white hover:border-navy-900">›</button>
      </div>
    </div>
  );
}
