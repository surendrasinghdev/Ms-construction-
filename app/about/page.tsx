import type { Metadata } from "next";
import Link from "next/link";
import { IMG, WORK, site, team } from "@/lib/site";
import { Brands, Marquee, StatsBand, WhyUs } from "@/components/Sections";
import { Gallery } from "@/components/Gallery";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { Img } from "@/components/Img";
import { Arrow, Check } from "@/components/Icon";
import { CTABand, PageHero, SectionHead } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "About Us",
  description: "M S Construction is a Noida-based civil contractor led by Madhav Singh - construction, manpower supply and plumbing across Delhi NCR.",
};

const values = [
  { t: "Do it once, do it right", d: "Concrete, waterproofing and concealed plumbing can't be redone cheaply. We check before we pour, test before we tile." },
  { t: "Say the real number", d: "Our estimates list quantities and brands. If something will cost more, you hear it from us before the bill does." },
  { t: "Be reachable", d: "You get the phone numbers of the people actually running your site - not a call centre." },
  { t: "Look after the workers", d: "Paid on time, safety gear on site, decent stay. A team that's treated well does better work." },
];

const milestones = [
  { y: "2012", t: "Started as a plumbing & civil repair team in Noida" },
  { y: "2015", t: "First complete house - a 200 sq yd home in Sector 71" },
  { y: "2018", t: "Manpower supply division for builders and contractors" },
  { y: "2021", t: "Registered under GST; first industrial projects in Sector 63" },
  { y: "2026", t: "180+ projects and a workforce of over 120 people" },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Built in Noida, on our own word" text="A family-run contracting firm that grew one site - and one referral - at a time." image={IMG.crane} crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="py-12 md:py-28">
        <div className="container-x grid items-start gap-8 lg:gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="aspect-[4/5] overflow-hidden rounded-lg lg:sticky lg:top-28">
            <Img src={[WORK.villaProgress, ...IMG.helmet]} alt="Villa under construction by M S Construction, Sector 72 Noida" className="h-full w-full" />
          </div>
          <div>
            <SectionHead eyebrow="Our story" title="From repair jobs to complete buildings" />
            <div className="prose-ms mt-6 text-base md:text-lg">
              <p>M S Construction began in {site.established} with a handful of plumbers and masons taking repair and small civil jobs around Sector 72. Madhav Singh, who had spent years as a site supervisor for larger contractors, wanted to run sites the way he thought they should be run - properly supervised, honestly billed and finished on time.</p>
              <p>Word spread from one house to the next. Today we take up complete residential and commercial construction, supply skilled and unskilled manpower to builders across NCR, and still run a plumbing team that answers same-day repair calls.</p>
              <p>Dinesh handles our manpower and site coordination - if you need 20 workers on Monday, he's the one making it happen.</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 md:mt-10 md:gap-4">
              {site.contacts.map((c) => (
                <div key={c.phone} className="rounded-lg border border-line bg-white p-3.5 md:p-6">
                  {c.name === "Madhav Singh" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={WORK.owner} alt="Madhav Singh, Proprietor" className="h-10 w-10 rounded-full object-cover md:h-14 md:w-14" loading="lazy" />
                  ) : (
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-navy-900 font-display text-base md:h-14 md:w-14 md:text-xl font-bold text-white">{c.name.split(" ").map((n) => n[0]).join("")}</div>
                  )}
                  <p className="mt-4 font-display text-base md:text-lg font-bold text-navy-900">{c.name}</p>
                  <p className="text-sm text-muted">{c.role}</p>
                  <a href={`tel:+91${c.phone}`} className="mt-1.5 inline-block py-2 font-semibold text-accent-dark">+91 {c.phone}</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="py-12 md:py-28">
        <div className="container-x">
        <div className="m-carousel grid gap-6 md:grid-cols-3">
          {[
            { t: "Our Mission", d: "To build safe, strong and honest structures for every family and business we work with - on time and on budget.", icon: "M12 2v4M12 18v4M2 12h4M18 12h4M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
            { t: "Our Vision", d: "To be the most trusted name in civil construction and manpower supply across Noida and Delhi NCR.", icon: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" },
            { t: "Our Promise", d: "Transparent billing, branded material, skilled workers and a supervisor who picks up your call - every single day.", icon: "M20 6 9 17l-5-5" },
          ].map((m, i) => (
            <div key={m.t} className={`rounded-lg p-5 md:p-8 ${i === 1 ? "bg-accent-dark text-white" : "border border-line bg-white"}`}>
              <span className={`grid h-11 w-11 place-items-center rounded-full md:h-14 md:w-14 ${i === 1 ? "bg-white/15" : "bg-accent-soft text-accent-dark"}`}>
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={m.icon} /></svg>
              </span>
              <h3 className={`mt-4 font-display text-xl font-extrabold md:mt-5 md:text-2xl ${i === 1 ? "" : "text-navy-900"}`}>{m.t}</h3>
              <p className={`mt-2 text-sm leading-relaxed md:mt-3 md:text-base ${i === 1 ? "text-white/90" : "text-muted"}`}>{m.d}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="What we stand for" title="Four rules we run every site by" />
          <div className="mt-6 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-6">
            {values.map((v, i) => (
              <div key={v.t} className="flex gap-3.5 rounded-lg border border-line p-4 md:gap-5 md:p-7">
                <span className="font-display text-2xl md:text-3xl font-extrabold text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 md:text-xl">{v.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted md:mt-2 md:text-base">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Our team" title="The people behind every site" text="Experienced hands who have been building in Noida for years." center />
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-12 md:gap-6 lg:grid-cols-4">
            {team.map((t, i) => (
              <div key={t.name} className="group overflow-hidden rounded-lg border border-line bg-white text-center">
                <div className="relative aspect-[4/3.6] overflow-hidden bg-navy-900">
                  {"photo" in t && t.photo ? (
                    <Img src={[t.photo]} alt={`${t.name}, ${t.role}`} className="h-full w-full object-[center_30%] transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <>
                  <Img src={[IMG.helmet, IMG.workers, IMG.team, IMG.tools][i]} alt="" className="h-full w-full opacity-40 transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full border-[3px] md:h-24 md:w-24 md:border-4 border-white bg-accent font-display text-lg md:text-3xl font-extrabold text-white">{t.name.split(" ").map((n) => n[0]).join("")}</span>
                  </span>
                    </>
                  )}
                </div>
                <div className="p-3 md:p-6">
                  <p className="font-display text-sm md:text-lg font-bold text-navy-900">{t.name}</p>
                  <p className="text-xs font-medium text-accent-dark md:text-sm">{t.role}</p>
                  <p className="mt-1 text-xs text-muted md:text-sm">{t.exp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <section className="py-12 md:py-28">
        <div className="container-x grid gap-8 lg:gap-14 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Milestones" title="How we got here" />
            <ol className="mt-7 md:mt-10 border-l-2 border-line">
              {milestones.map((m) => (
                <li key={m.y} className="relative pb-5 pl-7 last:pb-0 md:pb-8 md:pl-8">
                  <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-paper bg-accent" />
                  <p className="font-display text-base md:text-lg font-extrabold text-navy-900">{m.y}</p>
                  <p className="mt-1 text-muted">{m.t}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-lg bg-white p-5 md:p-10">
            <h3 className="font-display text-2xl font-bold text-navy-900">Company details</h3>
            <dl className="mt-6 divide-y divide-line">
              {[
                ["Firm name", site.name],
                ["Proprietor", "Madhav Singh"],
                ["GSTIN", site.gstin],
                ["Office", `${site.address.line1}, ${site.address.line2}, ${site.address.line3}`],
                ["Working hours", site.hours],
                ["Service area", "Noida, Greater Noida, Ghaziabad, Delhi NCR"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-0.5 py-2.5 text-sm sm:grid-cols-[150px_1fr] md:gap-1 md:py-4 md:text-base">
                  <dt className="text-sm font-semibold text-muted">{k}</dt>
                  <dd className="font-medium text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 space-y-2">
              {["Work to structural drawings", "Proper GST invoices", "Written warranty on waterproofing"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-ink"><Check className="h-5 w-5 text-accent" />{t}</li>
              ))}
            </ul>
            <Link href="/contact/" className="btn btn-primary mt-8">Talk to us <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="bg-sand/60 py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Client feedback" title="What families & builders say" center />
          <div className="mt-8 md:mt-12"><TestimonialSlider /></div>
        </div>
      </section>

      <section className="py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Gallery" title="Life on our sites" center />
          <div className="mt-8 md:mt-12"><Gallery count={9} /></div>
        </div>
      </section>

      <Brands />
      <CTABand />
    </>
  );
}
