"use client";
import { useEffect, useState } from "react";
import { IMG, services, site } from "@/lib/site";
import { Img } from "./Img";
import { Check, Phone, WhatsApp } from "./Icon";

const SHORT: Record<string, string> = {
  "civil-structural-works": "Civil Work",
  "residential-construction": "New House",
  "commercial-industrial": "Commercial",
  "manpower-supply": "Manpower",
  "plumbing-sanitation": "Plumbing",
  "renovation-finishing": "Renovation",
};

function useMonthEndCountdown() {
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      let t = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      const d = Math.floor(t / 86400); t -= d * 86400;
      const h = Math.floor(t / 3600); t -= h * 3600;
      const m = Math.floor(t / 60);
      setLeft({ d, h, m, s: t - m * 60 });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return left;
}

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [service, setService] = useState(services[1].slug);
  const [done, setDone] = useState<string | null>(null);
  const cd = useMonthEndCountdown();

  useEffect(() => {
    const openNow = () => { setDone(null); setOpen(true); };
    addEventListener("ms:enquiry", openNow);
    if (location.hash === "#free-visit") openNow();
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!sessionStorage.getItem("ms-popup")) {
      t = setTimeout(() => { openNow(); sessionStorage.setItem("ms-popup", "1"); }, 15000);
    }
    return () => { removeEventListener("ms:enquiry", openNow); if (t) clearTimeout(t); };
  }, []);

  const close = () => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 320);
  };

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  if (!open) return null;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const sv = services.find((x) => x.slug === service)?.title ?? "";
    const msg = `Free site visit request\nName: ${f.get("name")}\nPhone: +91 ${f.get("phone")}\nService: ${sv}\nLocation: ${f.get("location") || "-"}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setDone(String(f.get("name") || "").split(" ")[0] || "there");
  }

  const pad = (n: number) => String(n).padStart(2, "0");
  const field = "w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-base text-ink outline-none transition focus:border-navy-700 focus:bg-white focus:ring-4 focus:ring-navy-100";

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 sm:items-center sm:p-6 ${closing ? "opacity-0" : "animate-[fade_.3s_ease-out]"}`}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative grid max-h-[92dvh] w-full max-w-[880px] overflow-hidden rounded-t-3xl bg-white shadow-[0_40px_100px_-20px_rgba(8,26,44,.6)] sm:rounded-3xl md:grid-cols-[0.95fr_1.05fr] ${closing ? "translate-y-8 opacity-0 transition-all duration-300 sm:scale-95" : "animate-[sheet_.45s_cubic-bezier(.2,.9,.3,1.1)]"}`}
      >
        {/* close */}
        <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy-900 shadow-md transition-transform hover:rotate-90 md:bg-paper">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        {/* LEFT: visual */}
        <div className="relative hidden overflow-hidden bg-navy-900 md:block">
          <Img src={IMG.house1} alt="" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/10" />
          {/* stamp */}
          <div className="absolute left-6 top-6 grid h-28 w-28 rotate-[-12deg] place-items-center rounded-full border-[3px] border-dashed border-accent bg-white/95 text-center shadow-xl">
            <div>
              <p className="font-display text-3xl font-extrabold leading-none text-accent">FREE</p>
              <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.15em] text-navy-900">Site visit<br />+ Estimate</p>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            <p className="font-display text-2xl font-extrabold leading-tight">“Ghar ek baar banta hai.<br /><span className="text-accent">Sahi banna chahiye.”</span></p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["R", "S", "A", "N"].map((l, i) => (
                  <span key={l} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-navy-900 text-sm font-bold ${["bg-accent", "bg-white text-navy-900", "bg-navy-700", "bg-[#25D366]"][i]}`}>{l}</span>
                ))}
              </div>
              <p className="text-sm leading-tight text-white/80"><b className="text-white">180+ families</b><br />built with us in NCR</p>
            </div>
          </div>
        </div>

        {/* RIGHT: form / thank-you */}
        <div className="relative overflow-y-auto">
          {/* mobile drag handle + banner */}
          <div className="relative overflow-hidden bg-navy-900 px-6 pb-6 pt-3 text-white md:hidden">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/30" />
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 shrink-0 rotate-[-10deg] place-items-center rounded-full border-2 border-dashed border-accent bg-white text-center">
                <p className="font-display text-lg font-extrabold leading-none text-accent">FREE</p>
              </div>
              <p className="pr-10 font-display text-lg font-bold leading-snug">Site visit + written estimate, <span className="text-accent">no charges.</span></p>
            </div>
          </div>

          {done ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
              <span className="grid h-20 w-20 animate-[pop_.4s_ease-out] place-items-center rounded-full bg-green-500 text-white shadow-[0_0_0_10px_rgba(34,197,94,.15)]">
                <Check className="h-10 w-10" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-extrabold text-navy-900">Shukriya, {done}!</h2>
              <p className="mt-2 max-w-xs text-muted">Your request has opened in WhatsApp - just press send. Madhav ji's team will call you within 2 working hours.</p>
              <a href={`tel:+91${site.contacts[0].phone}`} className="btn btn-dark mt-6"><Phone /> Or call now: {site.contacts[0].phone}</a>
              <button type="button" onClick={close} className="mt-3 text-sm font-semibold text-muted underline underline-offset-4">Close</button>
            </div>
          ) : (
            <form onSubmit={submit} className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-dark">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> Only 6 visit slots left this month
              </div>
              <h2 id="popup-title" className="mt-4 font-display text-[1.75rem] font-extrabold leading-tight text-navy-900">Book your <span className="relative whitespace-nowrap text-accent">free site visit<svg viewBox="0 0 200 10" className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent/40" preserveAspectRatio="none"><path d="M2 7C50 2 150 2 198 6" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" /></svg></span></h2>

              {/* countdown */}
              <div className="mt-5 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">Offer ends in</span>
                <div className="flex gap-1.5">
                  {[[cd.d, "d"], [cd.h, "h"], [cd.m, "m"], [cd.s, "s"]].map(([v, l]) => (
                    <span key={l as string} className="min-w-11 rounded-lg bg-navy-900 px-2 py-1.5 text-center font-display text-sm font-bold tabular-nums text-white">
                      {pad(v as number)}<span className="ml-0.5 text-[0.65rem] font-semibold text-white/50">{l}</span>
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-sm font-semibold text-navy-900">What do you need?</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {services.map((s) => (
                  <button key={s.slug} type="button" onClick={() => setService(s.slug)} aria-pressed={service === s.slug}
                    className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition-all ${service === s.slug ? "scale-105 border-accent bg-accent text-white shadow-[0_6px_16px_-6px_rgba(232,89,26,.7)]" : "border-line bg-white text-ink hover:border-navy-700"}`}>
                    {SHORT[s.slug] ?? s.title}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <input name="name" required placeholder="Your name" aria-label="Your name" autoComplete="name" className={field} />
                <div className="flex overflow-hidden rounded-xl border border-line bg-paper transition focus-within:border-navy-700 focus-within:bg-white focus-within:ring-4 focus-within:ring-navy-100">
                  <span className="grid place-items-center border-r border-line px-3 text-sm font-semibold text-muted">+91</span>
                  <input name="phone" required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="Mobile number" aria-label="Mobile number" autoComplete="tel-national" className="w-full bg-transparent px-3 py-3.5 text-base outline-none" />
                </div>
                <input name="location" placeholder="Site location (e.g. Sector 50, Noida)" aria-label="Site location" className={`${field} sm:col-span-2 md:col-span-1 lg:col-span-2`} />
              </div>

              <button type="submit" className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 font-display text-lg font-bold text-white shadow-[0_14px_30px_-12px_rgba(232,89,26,.8)] transition-all hover:bg-accent-dark active:scale-[.98]">
                <WhatsApp className="h-5 w-5" /> Book my free visit
                <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>

              <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-[0.72rem] font-semibold leading-tight text-muted">
                {["No obligation", "Estimate in 3 days", "GST registered"].map((t) => (
                  <li key={t} className="flex flex-col items-center gap-1.5 rounded-lg bg-paper px-2 py-2.5"><Check className="h-4 w-4 text-green-600" />{t}</li>
                ))}
              </ul>
              <p className="mt-4 text-center text-sm text-muted">Prefer talking? <a href={`tel:+91${site.contacts[0].phone}`} className="font-bold text-navy-900 underline decoration-accent decoration-2 underline-offset-4">Call {site.contacts[0].phone}</a></p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
