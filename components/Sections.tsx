import Link from "next/link";
import { IMG, areas, brands, highlights, manpower, marquee, packages, site, stats, whyUs } from "@/lib/site";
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
    <section className="relative z-10 -mt-16 lg:-mt-20">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-lg bg-white shadow-[0_20px_50px_-20px_rgba(15,42,68,.35)] sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <div key={h.t} className={`flex items-center gap-4 p-6 ${i ? "border-t border-line sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i ? "lg:border-l" : ""} border-line`}>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-dark"><Path d={h.icon} /></span>
              <span><span className="block font-display text-lg font-bold text-navy-900">{h.t}</span><span className="text-sm text-muted">{h.d}</span></span>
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
    <div className={`overflow-hidden py-5 ${dark ? "bg-navy-950 text-white" : "bg-accent text-white"}`}>
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-xl font-extrabold uppercase tracking-wide md:text-2xl">
            {m}<svg viewBox="0 0 24 24" className="h-5 w-5 opacity-70" fill="currentColor"><path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6L12 17.2l-6.2 4.6 2.4-7.6L2 9.6h7.6z" /></svg>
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
      <div className="container-x relative grid grid-cols-2 gap-y-8 py-16 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-l-2 border-accent px-5">
            <p className="font-display text-4xl font-extrabold md:text-6xl"><Counter value={s.value} /></p>
            <p className="mt-2 text-white/70">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="bg-navy-950 py-20 text-white md:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.4fr]">
        <div>
          <span className="eyebrow light">Why choose us</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-[2.6rem]">8 reasons Noida families trust M S Construction</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">Building a house is the biggest investment most families make. Here's what you get when you hand your site to us.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg">
            <Img src={IMG.helmet} alt="Site engineer at work" className="h-full w-full" />
            <div className="absolute bottom-4 left-4 rounded-md bg-accent px-4 py-3">
              <p className="font-display text-3xl font-extrabold">100%</p>
              <p className="text-sm">work to engineer's drawings</p>
            </div>
          </div>
        </div>
        <div className="grid gap-px self-start overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2">
          {whyUs.map((w, i) => (
            <div key={w.t} className="bg-navy-950 p-6 transition-colors hover:bg-navy-900">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-white/5 text-accent"><Path d={w.icon} className="h-6 w-6" /></span>
                <span className="font-display text-sm font-bold text-white/25">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{w.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Construction packages" title="Clear per-sq-ft packages - pick what fits your budget" text="Material + labour, turnkey. Rates are indicative for Noida (2026) and are finalised after seeing your drawings." center />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.name} className={`relative flex flex-col rounded-xl border p-8 ${p.popular ? "border-accent bg-navy-900 text-white shadow-2xl lg:-my-4 lg:py-12" : "border-line bg-white"}`}>
              {p.popular && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">Most popular</span>}
              <h3 className={`font-display text-2xl font-extrabold ${p.popular ? "" : "text-navy-900"}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${p.popular ? "text-white/65" : "text-muted"}`}>{p.note}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className={`font-display text-5xl font-extrabold ${p.popular ? "text-accent" : "text-navy-900"}`}>₹{p.rate.toLocaleString("en-IN")}</span>
                <span className={p.popular ? "text-white/65" : "text-muted"}>/ sq ft</span>
              </p>
              <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 ${p.popular ? "border-white/10" : "border-line"}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[0.95rem]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{it}</li>
                ))}
              </ul>
              <Link href="/contact/" className={`btn mt-8 ${p.popular ? "btn-primary" : "btn-dark"}`}>Get {p.name} quote <Arrow /></Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">* Excludes Authority approval fees, boring, lift and electrical fixtures. Custom packages available.</p>
      </div>
    </section>
  );
}

export function CalculatorSection() {
  return (
    <section id="calculator" className="bg-sand/60 py-20 md:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Cost calculator" title="Kitna kharcha aayega? Check in 10 seconds" text="Move the slider, pick your floors and package - get an instant ballpark for your house construction in Noida." />
        <div className="mt-12"><CostCalculator /></div>
      </div>
    </section>
  );
}

export function ManpowerBlock() {
  return (
    <section className="relative overflow-hidden bg-accent py-20 text-white md:py-24">
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <span className="eyebrow light !text-white before:!bg-white">Manpower supply</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-[2.6rem]">Need workers on site by Monday?</h2>
          <p className="mt-4 text-lg text-white/90">Verified, experienced construction workforce with a team leader - supplied daily, weekly or per project across Noida, Greater Noida & Ghaziabad.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:+91${site.contacts[1].phone}`} className="btn bg-white text-navy-900 hover:bg-paper"><Phone /> Call Dinesh: {site.contacts[1].phone}</a>
            <a href={`https://wa.me/91${site.contacts[1].phone}?text=${encodeURIComponent("Hello Dinesh ji, I need manpower for my site.")}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><WhatsApp /> WhatsApp</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {manpower.map((m) => (
            <div key={m.role} className="rounded-lg bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-sm">
              <p className="font-display text-3xl font-extrabold">{m.count}</p>
              <p className="mt-1 text-sm leading-snug text-white/90">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section className="border-y border-line bg-white py-14">
      <div className="container-x">
        <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-muted">Trusted brands we build with</p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((b) => (
            <div key={b} className="grid h-16 place-items-center rounded-md border border-line bg-paper px-2 text-center font-display text-[0.95rem] font-bold text-navy-900/60 transition-colors hover:text-navy-900">{b}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section className="py-20 md:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHead eyebrow="Service areas" title="Working across Noida & Delhi NCR" text="Our office is in Sector 72, Noida - most sites are within an hour's drive, so supervisors visit daily." />
          <a href={`tel:+91${site.contacts[0].phone}`} className="btn btn-dark mt-8"><Phone /> Is my area covered? Call now</a>
        </div>
        <div className="flex flex-wrap gap-3">
          {areas.map((a) => (
            <span key={a} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[0.95rem] font-medium text-navy-900"><Pin className="h-4 w-4 text-accent" />{a}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
