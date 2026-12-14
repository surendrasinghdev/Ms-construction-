import type { Metadata } from "next";
import { IMG, projects } from "@/lib/site";
import { CTABand, PageHero, SectionHead } from "@/components/Blocks";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Gallery } from "@/components/Gallery";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { Marquee, StatsBand } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Projects",
  description: "Residential, commercial, industrial, plumbing and renovation projects by M S Construction across Noida, Greater Noida and Ghaziabad.",
};

export default function Projects() {
  const counts = ["Residential", "Commercial", "Industrial", "Plumbing", "Renovation"].map((t) => ({ t, n: projects.filter((p) => p.type === t).length }));
  return (
    <>
      <PageHero eyebrow="Our projects" title="Work that speaks for itself" text="Builder floors, villas, factory sheds, showrooms and society plumbing - a look at what we have delivered across NCR." image={IMG.apartment} crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
      <section className="py-10 md:py-24">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {counts.map((c) => (
              <div key={c.t} className="rounded-lg border border-line bg-white p-3 md:p-5">
                <p className="font-display text-2xl md:text-3xl font-extrabold text-accent">{String(c.n).padStart(2, "0")}</p>
                <p className="mt-1 font-semibold text-navy-900">{c.t}</p>
                <p className="text-xs text-muted">featured here</p>
              </div>
            ))}
          </div>
          <ProjectGrid />
        </div>
      </section>
      <Marquee />
      <StatsBand />
      <section className="py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Photo gallery" title="Moments from our sites" text="Foundations, slabs, finishing and handovers - tap to enlarge." center />
          <div className="mt-8 md:mt-12"><Gallery /></div>
        </div>
      </section>
      <section className="bg-sand/60 py-12 md:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Client feedback" title="Hear it from our clients" center />
          <div className="mt-8 md:mt-12"><TestimonialSlider /></div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
