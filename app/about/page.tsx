import type { Metadata } from "next";
import Link from "next/link";
import { IMG, site, stats } from "@/lib/site";
import { Img } from "@/components/Img";
import { Arrow, Check } from "@/components/Icon";
import { CTABand, PageHero, SectionHead } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "About Us",
  description: "M S Construction is a Noida-based civil contractor led by Madhav Singh — construction, manpower supply and plumbing across Delhi NCR.",
};

const values = [
  { t: "Do it once, do it right", d: "Concrete, waterproofing and concealed plumbing can't be redone cheaply. We check before we pour, test before we tile." },
  { t: "Say the real number", d: "Our estimates list quantities and brands. If something will cost more, you hear it from us before the bill does." },
  { t: "Be reachable", d: "You get the phone numbers of the people actually running your site — not a call centre." },
  { t: "Look after the workers", d: "Paid on time, safety gear on site, decent stay. A team that's treated well does better work." },
];

const milestones = [
  { y: "2012", t: "Started as a plumbing & civil repair team in Noida" },
  { y: "2015", t: "First complete house — a 200 sq yd home in Sector 71" },
  { y: "2018", t: "Manpower supply division for builders and contractors" },
  { y: "2021", t: "Registered under GST; first industrial projects in Sector 63" },
  { y: "2026", t: "180+ projects and a workforce of over 120 people" },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Built in Noida, on our own word" text="A family-run contracting firm that grew one site — and one referral — at a time." image={IMG.crane} crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="py-20 md:py-28">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="aspect-[4/5] overflow-hidden rounded-lg lg:sticky lg:top-28">
            <Img src={IMG.helmet} alt="M S Construction site supervisor" className="h-full w-full" />
          </div>
          <div>
            <SectionHead eyebrow="Our story" title="From repair jobs to complete buildings" />
            <div className="prose-ms mt-6 text-lg">
              <p>M S Construction began in {site.established} with a handful of plumbers and masons taking repair and small civil jobs around Sector 72. Madhav Singh, who had spent years as a site supervisor for larger contractors, wanted to run sites the way he thought they should be run — properly supervised, honestly billed and finished on time.</p>
              <p>Word spread from one house to the next. Today we take up complete residential and commercial construction, supply skilled and unskilled manpower to builders across NCR, and still run a plumbing team that answers same-day repair calls.</p>
              <p>Dinesh handles our manpower and site coordination — if you need 20 workers on Monday, he's the one making it happen.</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {site.contacts.map((c) => (
                <div key={c.phone} className="rounded-lg border border-line bg-white p-6">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-navy-900 font-display text-xl font-bold text-white">{c.name.split(" ").map((n) => n[0]).join("")}</div>
                  <p className="mt-4 font-display text-lg font-bold text-navy-900">{c.name}</p>
                  <p className="text-sm text-muted">{c.role}</p>
                  <a href={`tel:+91${c.phone}`} className="mt-3 inline-block font-semibold text-accent-dark">+91 {c.phone}</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="container-x grid grid-cols-2 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-4 text-center">
              <p className="font-display text-4xl font-extrabold md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="What we stand for" title="Four rules we run every site by" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.t} className="flex gap-5 rounded-lg border border-line p-7">
                <span className="font-display text-3xl font-extrabold text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-900">{v.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Milestones" title="How we got here" />
            <ol className="mt-10 border-l-2 border-line">
              {milestones.map((m) => (
                <li key={m.y} className="relative pb-8 pl-8 last:pb-0">
                  <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-paper bg-accent" />
                  <p className="font-display text-lg font-extrabold text-navy-900">{m.y}</p>
                  <p className="mt-1 text-muted">{m.t}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-lg bg-white p-8 md:p-10">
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
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr]">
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

      <CTABand />
    </>
  );
}
