import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/site";
import { formatDate, posts } from "@/lib/posts";
import { Img } from "@/components/Img";
import { Arrow } from "@/components/Icon";
import { CTABand, PageHero } from "@/components/Blocks";
import { CalculatorSection, Marquee } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical construction guides for Noida home owners - costs, curing, plumbing, manpower and waterproofing.",
};

export default function Blog() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow="Blog" title="Site notes for home owners & builders" text="Practical guides from our sites - written for people building, not for engineers." image={IMG.blueprint} crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <section className="py-10 md:py-24">
        <div className="container-x">
          <Link href={`/blog/${lead.slug}/`} className="group grid overflow-hidden rounded-lg border border-line bg-white lg:grid-cols-2">
            <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px]"><Img src={lead.image} alt="" className="h-full w-full transition-transform duration-500 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center p-5 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">Featured · {lead.category}</p>
              <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy-900 group-hover:text-accent-dark md:text-3xl">{lead.title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{lead.excerpt}</p>
              <p className="mt-6 text-sm text-muted">{lead.author} · {formatDate(lead.date)} · {lead.readTime}</p>
            </div>
          </Link>
          <div className="mt-5 grid grid-cols-2 gap-3 md:mt-8 md:gap-6 lg:grid-cols-4">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white">
                <div className="aspect-[4/3] overflow-hidden"><Img src={p.image} alt="" className="h-full w-full transition-transform duration-500 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col p-3 md:p-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-accent-dark md:text-xs">{p.category}</p>
                  <h3 className="mt-1 flex-1 font-display text-sm md:mt-2 md:text-lg font-bold leading-snug text-navy-900 group-hover:text-accent-dark">{p.title}</h3>
                  <p className="mt-2 flex items-center justify-between text-xs text-muted md:mt-4 md:text-sm">{formatDate(p.date)} <Arrow className="h-4 w-4 text-accent" /></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Marquee dark />
      <CalculatorSection />
      <CTABand />
    </>
  );
}
