"use client";
import { useMemo, useState } from "react";
import { packages, site } from "@/lib/site";
import { WhatsApp } from "./Icon";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const lakh = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : `₹${(n / 1e5).toFixed(1)} Lakh`);

export function CostCalculator() {
  const [plot, setPlot] = useState(150);
  const [floors, setFloors] = useState(4);
  const [pkg, setPkg] = useState(1);
  const [basement, setBasement] = useState(false);

  const r = useMemo(() => {
    const perFloor = plot * 9 * 0.75; // sq yd → sq ft, ~75% ground coverage
    const area = perFloor * floors + (basement ? perFloor : 0);
    const rate = packages[pkg].rate;
    const total = area * rate * (basement ? 1.04 : 1);
    return { area, rate, total, structure: total * 0.55, finishing: total * 0.3, services: total * 0.15, months: Math.round(4 + floors * 1.6 + (basement ? 2 : 0)) };
  }, [plot, floors, pkg, basement]);

  const msg = `Hello, I used the cost calculator.\nPlot: ${plot} sq yd, Floors: ${floors}${basement ? " + basement" : ""}\nPackage: ${packages[pkg].name}\nEstimate: ${lakh(r.total)}\nPlease share a detailed quote.`;

  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-white shadow-sm lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5 p-4 md:space-y-7 md:p-10">
        <div>
          <div className="flex items-baseline justify-between"><label htmlFor="plot" className="font-semibold text-navy-900">Plot size</label><span className="font-display text-xl font-extrabold text-accent-dark">{plot} sq yd</span></div>
          <input id="plot" type="range" min={50} max={500} step={10} value={plot} onChange={(e) => setPlot(+e.target.value)} className="mt-3 w-full" />
          <div className="mt-1 flex justify-between text-xs text-muted"><span>50</span><span>500 sq yd</span></div>
        </div>
        <div>
          <p className="font-semibold text-navy-900">Number of floors (incl. stilt/ground)</p>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((f) => (
              <button key={f} type="button" onClick={() => setFloors(f)} className={`h-11 rounded-md border font-semibold transition-colors ${floors === f ? "border-navy-900 bg-navy-900 text-white" : "border-line hover:border-navy-700"}`}>{f}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-navy-900">Construction package</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {packages.map((p, k) => (
              <button key={p.name} type="button" onClick={() => setPkg(k)} className={`rounded-md border p-3 text-left transition-colors ${pkg === k ? "border-accent bg-accent-soft" : "border-line hover:border-navy-700"}`}>
                <span className="block font-semibold text-navy-900">{p.name}</span>
                <span className="text-sm text-muted">{inr(p.rate)}/sq ft</span>
              </button>
            ))}
          </div>
        </div>
        <label className="flex cursor-pointer items-center gap-3 rounded-md border border-line p-4">
          <input type="checkbox" checked={basement} onChange={(e) => setBasement(e.target.checked)} className="h-5 w-5 accent-[var(--color-accent)]" />
          <span><span className="font-semibold text-navy-900">Add basement</span><span className="block text-sm text-muted">Extra excavation, retaining walls & waterproofing</span></span>
        </label>
      </div>
      <div className="flex flex-col bg-navy-900 p-4 text-white md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-white/60">Estimated construction cost</p>
        <p className="mt-2 font-display text-4xl font-extrabold text-accent-light md:text-6xl">{lakh(r.total)}</p>
        <p className="mt-2 text-white/70">≈ {Math.round(r.area).toLocaleString("en-IN")} sq ft built-up @ {inr(r.rate)}/sq ft</p>
        <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm md:mt-8 md:space-y-3 md:pt-6 md:text-[0.95rem]">
          {[["Structure (RCC, masonry, plaster)", r.structure], ["Finishing (tiles, paint, doors)", r.finishing], ["Plumbing & electrical", r.services]].map(([k, v]) => (
            <div key={k as string} className="flex justify-between gap-4"><dt className="text-white/70">{k}</dt><dd className="font-semibold">{lakh(v as number)}</dd></div>
          ))}
          <div className="flex justify-between gap-4"><dt className="text-white/70">Approx. timeline</dt><dd className="font-semibold">{r.months} months</dd></div>
        </dl>
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8"><WhatsApp /> Get exact quote on WhatsApp</a>
        <p className="mt-4 text-xs leading-relaxed text-white/50">Indicative estimate only. Final cost depends on drawings, soil, specifications and current material rates.</p>
      </div>
    </div>
  );
}
