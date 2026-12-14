"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { services, site } from "@/lib/site";
import { Phone, WhatsApp } from "./Icon";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white shadow-[0_-6px_20px_-10px_rgba(0,0,0,.25)] md:hidden">
      <a href={`tel:+91${site.contacts[0].phone}`} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-navy-900"><Phone className="h-5 w-5 text-accent" />Call</a>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-navy-900"><WhatsApp className="h-5 w-5 text-[#25D366]" />WhatsApp</a>
      <Link href="/contact/" className="flex flex-col items-center justify-center bg-accent text-xs font-bold uppercase tracking-wide text-white">Free Quote</Link>
    </div>
  );
}

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("ms-popup")) return;
    const t = setTimeout(() => { setOpen(true); sessionStorage.setItem("ms-popup", "1"); }, 15000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);
  if (!open) return null;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Website enquiry\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nService: ${f.get("service")}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setOpen(false);
  }
  const field = "w-full rounded-md border border-line bg-paper px-4 py-3 outline-none focus:border-navy-700 focus:bg-white";
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-navy-950/70 p-4" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-labelledby="popup-title">
      <div className="animate-pop w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative bg-navy-900 p-6 text-white">
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20">✕</button>
          <p className="text-xs font-bold uppercase tracking-wider text-accent">Limited slots this month</p>
          <h2 id="popup-title" className="mt-2 font-display text-2xl font-extrabold">Book a FREE site visit & estimate</h2>
          <p className="mt-1 text-sm text-white/70">Our engineer visits your plot and gives a written estimate within 3 days.</p>
        </div>
        <form onSubmit={submit} className="space-y-3 p-6">
          <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
          <input name="phone" required type="tel" inputMode="tel" placeholder="Mobile number" aria-label="Mobile number" className={field} />
          <select name="service" aria-label="Service" className={field}>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select>
          <button type="submit" className="btn btn-primary w-full">Book free visit</button>
          <p className="text-center text-xs text-muted">Or call <a href={`tel:+91${site.contacts[0].phone}`} className="font-semibold text-navy-900">+91 {site.contacts[0].phone}</a></p>
        </form>
      </div>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setShow(scrollY > 500);
      setProgress(max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const c = 2 * Math.PI * 22;
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[9.5rem] right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-white shadow-lg ring-2 ring-white transition-all duration-300 hover:bg-accent md:bottom-24 md:right-7 ${show ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="22" fill="none" stroke="#E8591A" strokeWidth="2.5" strokeDasharray={c} strokeDashoffset={c * (1 - progress)} strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}
