import type { Metadata } from "next";
import { IMG, site } from "@/lib/site";
import { Clock, Mail, Phone, Pin } from "@/components/Icon";
import { CTABand, PageHero } from "@/components/Blocks";
import { Areas, Highlights, Marquee } from "@/components/Sections";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact M S Construction, A/54A Sector-72 Noida. Call Madhav Singh 9810276881 or Dinesh 8882097369.",
};

export default function Contact() {
  const mapQ = encodeURIComponent("Sector 72, Noida, Uttar Pradesh 201301");
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your site" text="Free site visit in Noida & Greater Noida. Call, WhatsApp or send the form - we reply the same day." image={IMG.tools} crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <Highlights />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[380px_1fr]">
          <div className="space-y-4">
            {site.contacts.map((c) => (
              <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-4 rounded-lg border border-line bg-white p-5 transition-colors hover:border-accent">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-white"><Phone className="h-5 w-5" /></span>
                <span><span className="block text-sm text-muted">{c.name} · {c.role}</span><span className="font-display text-lg font-bold text-navy-900">+91 {c.phone}</span></span>
              </a>
            ))}
            <div className="space-y-5 rounded-lg bg-navy-900 p-6 text-white/80">
              <p className="flex gap-3"><Pin className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><span className="block font-semibold text-white">Office</span>{site.address.line1}, {site.address.line2}, {site.address.line3}</span></p>
              <p className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><span className="block font-semibold text-white">Email</span><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></span></p>
              <p className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><span className="block font-semibold text-white">Working hours</span>{site.hours}</span></p>
              <p className="border-t border-white/10 pt-4 text-sm">GSTIN: <span className="text-white">{site.gstin}</span></p>
            </div>
          </div>
          <div className="rounded-lg border border-line bg-white p-6 md:p-10">
            <h2 className="font-display text-2xl font-extrabold text-navy-900 md:text-3xl">Request a site visit or quote</h2>
            <p className="mt-2 text-muted">Takes under a minute. Fields marked * are required.</p>
            <div className="mt-8"><ContactForm /></div>
          </div>
        </div>
        <div className="container-x mt-10">
          <div className="overflow-hidden rounded-lg border border-line">
            <iframe title="M S Construction location map" src={`https://maps.google.com/maps?q=${mapQ}&z=14&output=embed`} className="h-[360px] w-full md:h-[440px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
      <Marquee />
      <Areas />
      <CTABand />
    </>
  );
}
