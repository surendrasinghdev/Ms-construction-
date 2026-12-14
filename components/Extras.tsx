"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Phone, WhatsApp } from "./Icon";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white shadow-[0_-6px_20px_-10px_rgba(0,0,0,.25)] md:hidden">
      <a href={`tel:+91${site.contacts[0].phone}`} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-navy-900"><Phone className="h-5 w-5 text-accent" />Call</a>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-navy-900"><WhatsApp className="h-5 w-5 text-[#25D366]" />WhatsApp</a>
      <Link href="/contact/" onClick={(e) => { e.preventDefault(); dispatchEvent(new Event("ms:enquiry")); }} className="flex flex-col items-center justify-center bg-accent text-xs font-bold uppercase tracking-wide text-white">Free Quote</Link>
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
