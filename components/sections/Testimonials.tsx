import { instagramProof, site, testimonials, testimonialsDisclaimer } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionAurora } from "@/components/ui/SectionAurora";
import { TestimonialTab } from "@/components/sections/TestimonialTab";
import { TestimonialSlide } from "@/components/sections/TestimonialSlide";

export const Testimonials = () => (
  <section id="opinie" className="relative scroll-mt-20 overflow-hidden py-[2.1875rem] sm:py-24">
    <SectionAurora variant="right" />
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow="Opinie"
        title="Co mówią członkowie społeczności."
        accent="członkowie społeczności."
        description={testimonialsDisclaimer}
      />
    </div>
    <div className="opinions mx-auto mt-8 grid max-w-7xl gap-4 px-4 sm:mt-14 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
      <fieldset className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        <legend className="sr-only">Wybierz opinię</legend>
        {testimonials.map((item, i) => (
          <TestimonialTab key={item.src} item={item} defaultChecked={i === 0} />
        ))}
      </fieldset>
      <div className="min-w-0 rounded-2xl border border-green/30 bg-surface p-3 shadow-[0_0_70px_-30px] shadow-green/70 sm:p-5">
        {testimonials.map((item) => (
          <TestimonialSlide key={item.src} item={item} />
        ))}
      </div>
    </div>
    <p className="mt-6 text-center">
      <a
        href={site.contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-green-ink underline-offset-4 hover:underline"
      >
        {instagramProof.allTestimonials}
      </a>
    </p>
  </section>
);
