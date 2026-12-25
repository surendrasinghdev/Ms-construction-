import Link from "next/link";
import { IMG, WORK, areas, brands, highlights, manpower, marquee, packages, site, stats, whyUs } from "@/lib/site";
import { Img } from "./Img";
import { Counter } from "./Counter";
import { CostCalculator } from "./CostCalculator";
import { Arrow, Check, Phone, Pin, WhatsApp } from "./Icon";
import { SectionHead } from "./Blocks";

const Path = ({ d, className = "h-7 w-7" }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export function Highlights() {
  return (
    <section className="relative z-10 -mt-8 md:-mt-16 lg:-mt-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-line shadow-[0_20px_50px_-20px_rgba(15,42,68,.35)] lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.t} className="flex flex-col items-start gap-2 bg-white p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-dark sm:h-14 sm:w-14"><Path d={h.icon} className="h-5 w-5 sm:h-7 sm:w-7" /></span>
              <span><span className="block font-display text-[0.85rem] font-bold leading-tight text-navy-900 sm:text-base md:text-lg">{h.t}</span><span className="mt-0.5 block text-xs leading-snug text-muted sm:text-sm">{h.d}</span></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...marquee, ...marquee];
  return (
    <div className={`overflow-hidden py-3 md:py-5 ${dark ? "bg-navy-950 text-white" : "bg-accent text-white"}`}>
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-6 font-display text-base font-extrabold uppercase tracking-wide md:gap-8 md:text-2xl">
            {m}<svg viewBox="0 0 24 24" className="h-4 w-4 opacity-70 md:h-5 md:w-5" fill="currentColor"><path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6L12 17.2l-6.2 4.6 2.4-7.6L2 9.6h7.6z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <Img src={IMG.crane} alt="" className="absolute inset-0 h-full w-full opacity-15" />
      <div className="container-x relative grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4 md:gap-y-8 md:py-16">
        {stats.map((s) => (
          <div key={s.label} className="border-l-2 border-accent px-3 md:px-5">
            <p className="font-display text-3xl font-extrabold md:text-6xl"><Counter value={s.value} /></p>
            <p className="mt-1 text-xs text-white/70 md:mt-2 md:text-base">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="bg-navy-950 py-12 text-white md:py-28">
      <div className="container-x grid gap-8 lg:gap-14 lg:grid-cols-[0.9fr_1.4fr]">
        <div>
          <span className="eyebrow light">Why choose us</span>
          <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight md:text-[2.6rem]">8 reasons Noida families trust M S Construction</h2>
          <p className="mt-3 text-[0.95rem] md:mt-5 md:text-lg leading-relaxed text-white/70">Building a house is the biggest investment most families make. Here's what you get when you hand your site to us.</p>
          <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-lg lg:block">
            <Img src={[WORK.structureSide, ...IMG.helmet]} alt="Multi-storey structure work by M S Construction" className="h-full w-full" />
            <div className="absolute bottom-4 left-4 rounded-md bg-accent px-4 py-3">
              <p className="font-display text-2xl md:text-3xl font-extrabold">100%</p>
              <p className="text-sm">work to engineer's drawings</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-lg bg-white/10">
          {whyUs.map((w, i) => (
            <div key={w.t} className="bg-navy-950 p-3.5 transition-colors hover:bg-navy-900 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-md bg-white/5 text-accent-light sm:h-12 sm:w-12"><Path d={w.icon} className="h-5 w-5 sm:h-6 sm:w-6" /></span>
                <span aria-hidden="true" className="font-display text-xs font-bold text-white/40 sm:text-sm">0{i + 1}</span>
              </div>
              <h3 className="mt-2.5 font-display text-[0.85rem] font-bold leading-snug sm:mt-4 sm:text-base md:text-lg">{w.t}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/60 sm:mt-2 sm:text-[0.95rem]">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section className="py-12 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Construction packages" title="Clear per-sq-ft packages - pick what fits your budget" text="Material + labour, turnkey. Rates are indicative for Noida (2026) and are finalised after seeing your drawings." center />
        <div className="m-carousel mt-6 grid items-stretch gap-6 pt-4 md:mt-14 md:pt-0 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.name} className={`relative flex flex-col rounded-xl border p-4 md:p-8 ${p.popular ? "border-accent bg-navy-900 text-white shadow-2xl lg:-my-4 lg:py-12" : "border-line bg-white"}`}>
              {p.popular && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">Most popular</span>}
              <h3 className={`font-display text-xl font-extrabold md:text-2xl ${p.popular ? "" : "text-navy-900"}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${p.popular ? "text-white/65" : "text-muted"}`}>{p.note}</p>
              <p className="mt-2 flex items-baseline gap-1 md:mt-6">
                <span className={`font-display text-3xl md:text-5xl font-extrabold ${p.popular ? "text-accent-light" : "text-navy-900"}`}>₹{p.rate.toLocaleString("en-IN")}</span>
                <span className={p.popular ? "text-white/65" : "text-muted"}>/ sq ft</span>
              </p>
              <ul className={`mt-3 flex-1 space-y-1.5 border-t pt-3 md:mt-7 md:space-y-3 md:pt-7 ${p.popular ? "border-white/10" : "border-line"}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2 text-[0.8rem] md:gap-3 md:text-[0.95rem]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent md:h-5 md:w-5" />{it}</li>
                ))}
              </ul>
              <Link href="/contact/" className={`btn mt-4 md:mt-8 ${p.popular ? "btn-primary" : "btn-dark"}`}>Get {p.name} quote <Arrow /></Link>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-muted md:hidden">Swipe to compare packages →</p>
        <p className="mt-4 text-center text-xs text-muted md:mt-8 md:text-sm">* Excludes Authority approval fees, boring, lift and electrical fixtures. Custom packages available.</p>
      </div>
    </section>
  );
}

export function CalculatorSection() {
  return (
    <section id="calculator" className="bg-sand/60 py-12 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Cost calculator" title="Kitna kharcha aayega? Check in 10 seconds" text="Move the slider, pick your floors and package - get an instant ballpark for your house construction in Noida." />
        <div className="mt-8 md:mt-12"><CostCalculator /></div>
      </div>
    </section>
  );
}

export function ManpowerBlock() {
  return (
    <section className="relative overflow-hidden bg-accent-dark py-12 text-white md:py-24">
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="container-x relative grid items-center gap-8 lg:gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <span className="eyebrow light !text-white before:!bg-white">Manpower supply</span>
          <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight md:text-[2.6rem]">Need workers on site by Monday?</h2>
          <p className="mt-3 text-[0.95rem] md:mt-4 md:text-lg text-white/90">Verified, experienced construction workforce with a team leader - supplied daily, weekly or per project across Noida, Greater Noida & Ghaziabad.</p>
          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-8 md:gap-3">
            <a href={`tel:+91${site.contacts[1].phone}`} className="btn bg-white text-navy-900 hover:bg-paper"><Phone /> Call Dinesh: {site.contacts[1].phone}</a>
            <a href={`https://wa.me/91${site.contacts[1].phone}?text=${encodeURIComponent("Hello Dinesh ji, I need manpower for my site.")}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><WhatsApp /> WhatsApp</a>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {manpower.map((m) => (
            <div key={m.role} className="rounded-lg bg-white/10 p-2.5 ring-1 ring-white/20 backdrop-blur-sm md:p-5">
              <p className="font-display text-lg font-extrabold md:text-3xl">{m.count}</p>
              <p className="mt-0.5 text-xs leading-tight text-white/90 md:mt-1 md:text-sm md:leading-snug">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section className="border-y border-line bg-white py-10 md:py-14">
      <div className="container-x">
        <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted md:text-sm">Trusted brands we build with</p>
        <div className="mt-5 grid grid-cols-4 gap-2 md:mt-8 md:gap-3 lg:grid-cols-8">
          {brands.map((b) => (
            <div key={b} className="grid h-12 place-items-center rounded-md border border-line bg-paper px-1 text-center font-display text-xs font-bold leading-tight md:h-16 md:px-2 md:text-[0.95rem] text-navy-900/60 transition-colors hover:text-navy-900">{b}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section className="py-12 md:py-24">
      <div className="container-x grid items-center gap-8 lg:gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHead eyebrow="Service areas" title="Working across Noida & Delhi NCR" text="Our office is in Sector 72, Noida - most sites are within an hour's drive, so supervisors visit daily." />
          <a href={`tel:+91${site.contacts[0].phone}`} className="btn btn-dark mt-5 md:mt-8"><Phone /> Is my area covered? Call now</a>
        </div>
        <div className="flex flex-wrap gap-1.5 md:gap-3">
          {areas.map((a) => (
            <span key={a} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-navy-900 md:gap-2 md:px-4 md:py-2.5 md:text-[0.95rem]"><Pin className="h-3.5 w-3.5 text-accent md:h-4 md:w-4" />{a}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
