import Link from "next/link";
import { areas, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Clock, Mail, Phone, Pin } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="border-b border-white/10">
        <div className="container-x grid grid-cols-2 gap-2 py-6 md:grid-cols-3 md:gap-4 md:py-10">
          {[
            { k: "Call Madhav Singh", v: `+91 ${site.contacts[0].phone}`, href: `tel:+91${site.contacts[0].phone}`, I: Phone },
            { k: "Call Dinesh (Manpower)", v: `+91 ${site.contacts[1].phone}`, href: `tel:+91${site.contacts[1].phone}`, I: Phone },
            { k: "Email us", v: site.email, href: `mailto:${site.email}`, I: Mail },
          ].map(({ k, v, href, I }) => (
            <a key={k} href={href} className={`flex items-center gap-2.5 rounded-lg bg-white/5 p-3 ring-1 ring-white/10 transition-colors hover:bg-white/10 md:gap-4 md:p-5 ${I === Mail ? "col-span-2 md:col-span-1" : ""}`}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-white md:h-12 md:w-12"><I className="h-4 w-4 md:h-5 md:w-5" /></span>
              <span className="min-w-0"><span className="block truncate text-xs text-white/55 md:text-sm">{k}</span><span className="block truncate font-display text-[0.8rem] font-bold text-white md:text-lg"><span className={I === Mail ? "" : "hidden md:inline"}>{v.startsWith("+91") ? "+91 " : ""}</span>{v.replace("+91 ", "")}</span></span>
            </a>
          ))}
        </div>
      </div>
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-7 py-8 md:gap-8 md:py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed md:mt-6 md:text-[0.95rem]">
            Civil contractor based in Sector 72, Noida. Construction, skilled manpower and plumbing for homes, builder floors and businesses across Delhi NCR.
          </p>
          <p className="mt-5 text-sm">GSTIN: <span className="text-white">{site.gstin}</span></p>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white">Services</h3>
          <ul className="mt-2 space-y-0.5 text-sm md:mt-5 md:space-y-3 md:text-[0.95rem]">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`} className="inline-block py-1.5 hover:text-accent-light md:py-0">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white">Company</h3>
          <ul className="mt-2 space-y-0.5 text-sm md:mt-5 md:space-y-3 md:text-[0.95rem]">
            <li><Link href="/about/" className="inline-block py-1.5 hover:text-accent-light md:py-0">About Us</Link></li>
            <li><Link href="/services/" className="inline-block py-1.5 hover:text-accent-light md:py-0">All Services</Link></li>
            <li><Link href="/projects/" className="inline-block py-1.5 hover:text-accent-light md:py-0">Projects</Link></li>
            <li><Link href="/blog/" className="inline-block py-1.5 hover:text-accent-light md:py-0">Blog</Link></li>
            <li><Link href="/#calculator" className="inline-block py-1.5 hover:text-accent-light md:py-0">Cost Calculator</Link></li>
            <li><Link href="/contact/" className="inline-block py-1.5 hover:text-accent-light md:py-0">Contact</Link></li>
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h3 className="font-display text-base font-bold text-white">Get in touch</h3>
          <ul className="mt-3 space-y-2.5 text-sm md:mt-5 md:space-y-4 md:text-[0.95rem]">
            <li className="flex gap-3"><Pin className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" /><span>{site.address.line1},<br />{site.address.line2},<br />{site.address.line3}</span></li>
            {site.contacts.map((c) => (
              <li key={c.phone} className="hidden gap-3 md:flex"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" /><a href={`tel:+91${c.phone}`} className="hover:text-white">{c.name}: +91 {c.phone}</a></li>
            ))}
            <li className="hidden gap-3 md:flex"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 md:py-8">
          <p className="text-xs font-bold uppercase tracking-wider text-white md:text-sm">Areas we serve</p>
          <p className="mt-2 text-xs leading-relaxed text-white/55 md:mt-3 md:text-sm">{areas.join(" | ")}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-4 text-xs sm:flex-row md:gap-2 md:py-6 md:text-sm sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} M S Construction, Noida. All rights reserved.</p>
          <p className="text-white/50">Licensed & GST-registered civil contractor</p>
        </div>
      </div>
    </footer>
  );
}
