import Link from "next/link";
import { areas, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Clock, Mail, Phone, Pin } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="border-b border-white/10">
        <div className="container-x grid gap-4 py-10 md:grid-cols-3">
          {[
            { k: "Call Madhav Singh", v: `+91 ${site.contacts[0].phone}`, href: `tel:+91${site.contacts[0].phone}`, I: Phone },
            { k: "Call Dinesh (Manpower)", v: `+91 ${site.contacts[1].phone}`, href: `tel:+91${site.contacts[1].phone}`, I: Phone },
            { k: "Email us", v: site.email, href: `mailto:${site.email}`, I: Mail },
          ].map(({ k, v, href, I }) => (
            <a key={k} href={href} className="flex items-center gap-4 rounded-lg bg-white/5 p-5 ring-1 ring-white/10 transition-colors hover:bg-white/10">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-white"><I className="h-5 w-5" /></span>
              <span><span className="block text-sm text-white/55">{k}</span><span className="font-display text-lg font-bold text-white">{v}</span></span>
            </a>
          ))}
        </div>
      </div>
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed">
            Civil contractor based in Sector 72, Noida. Construction, skilled manpower and plumbing for homes, builder floors and businesses across Delhi NCR.
          </p>
          <p className="mt-5 text-sm">GSTIN: <span className="text-white">{site.gstin}</span></p>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`} className="hover:text-accent">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            <li><Link href="/about/" className="hover:text-accent">About Us</Link></li>
            <li><Link href="/services/" className="hover:text-accent">All Services</Link></li>
            <li><Link href="/projects/" className="hover:text-accent">Projects</Link></li>
            <li><Link href="/blog/" className="hover:text-accent">Blog</Link></li>
            <li><Link href="/#calculator" className="hover:text-accent">Cost Calculator</Link></li>
            <li><Link href="/contact/" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-[0.95rem]">
            <li className="flex gap-3"><Pin className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span>{site.address.line1},<br />{site.address.line2},<br />{site.address.line3}</span></li>
            {site.contacts.map((c) => (
              <li key={c.phone} className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><a href={`tel:+91${c.phone}`} className="hover:text-white">{c.name}: +91 {c.phone}</a></li>
            ))}
            <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-8">
          <p className="text-sm font-bold uppercase tracking-wider text-white">Areas we serve</p>
          <p className="mt-3 text-sm leading-relaxed text-white/55">{areas.join(" | ")}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} M S Construction, Noida. All rights reserved.</p>
          <p className="text-white/50">Licensed & GST-registered civil contractor</p>
        </div>
      </div>
    </footer>
  );
}
