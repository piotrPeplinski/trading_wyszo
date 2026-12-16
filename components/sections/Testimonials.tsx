import { testimonials, testimonialsDisclaimer } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionAurora } from "@/components/ui/SectionAurora";
import { TestimonialShot } from "@/components/sections/TestimonialShot";

export const Testimonials = () => (
  <section className="relative overflow-hidden py-[2.1875rem] sm:py-24">
    <SectionAurora variant="right" />
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow="Opinie"
        title="Co mówią członkowie społeczności."
        accent="członkowie społeczności."
        description={testimonialsDisclaimer}
      />
    </div>
    <div className="mx-auto mt-8 flex max-w-5xl flex-col gap-4 px-4 sm:mt-14 sm:px-6">
      {testimonials.map((image) => (
        <TestimonialShot key={image.src} image={image} />
      ))}
    </div>
  </section>
);
