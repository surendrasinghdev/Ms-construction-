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
      <section className="py-10 md:py-24">
        <div className="container-x grid gap-6 md:gap-10 lg:grid-cols-[380px_1fr]">
          <div className="grid grid-cols-2 gap-2.5 md:block md:space-y-4">
            {site.contacts.map((c) => (
              <a key={c.phone} href={`tel:+91${c.phone}`} className="flex items-center gap-2 rounded-lg border border-line bg-white p-2.5 transition-colors md:gap-4 md:p-5 hover:border-accent">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-white md:h-12 md:w-12"><Phone className="h-4 w-4 md:h-5 md:w-5" /></span>
                <span className="min-w-0"><span className="block truncate text-xs text-muted md:text-sm">{c.name}<span className="hidden md:inline"> · {c.role}</span></span><span className="block whitespace-nowrap font-display text-[0.8rem] md:text-lg font-bold text-navy-900"><span className="hidden md:inline">+91 </span>{c.phone}</span></span>
              </a>
            ))}
            <div className="col-span-2 space-y-3 rounded-lg bg-navy-900 p-4 text-sm text-white/80 md:space-y-5 md:p-6 md:text-base">
              <p className="flex gap-3"><Pin className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><span className="block font-semibold text-white">Office</span>{site.address.line1}, {site.address.line2}, {site.address.line3}</span></p>
              <p className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><span className="block font-semibold text-white">Email</span><a href={`mailto:${site.email}`} className="-my-2 inline-block py-2 hover:text-white">{site.email}</a></span></p>
              <p className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span><span className="block font-semibold text-white">Working hours</span>{site.hours}</span></p>
              <p className="border-t border-white/10 pt-4 text-sm">GSTIN: <span className="text-white">{site.gstin}</span></p>
            </div>
          </div>
          <div className="rounded-lg border border-line bg-white p-4 md:p-10">
            <h2 className="font-display text-xl font-extrabold text-navy-900 md:text-3xl">Request a site visit or quote</h2>
            <p className="mt-1 text-sm text-muted md:mt-2 md:text-base">Takes under a minute. Fields marked * are required.</p>
            <div className="mt-5 md:mt-8"><ContactForm /></div>
          </div>
        </div>
        <div className="container-x mt-7 md:mt-10">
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
