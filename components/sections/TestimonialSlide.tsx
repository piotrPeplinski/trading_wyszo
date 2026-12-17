import Image from "next/image";
import { testimonials } from "@/content/site-content";

interface TestimonialSlideProps {
  item: (typeof testimonials)[number];
}

export const TestimonialSlide = ({ item }: TestimonialSlideProps) => (
  <div className="opinion-slide hidden">
    <p className="px-1 pb-3 text-base font-medium leading-relaxed text-ink sm:hidden">{item.excerpt}</p>
    <div className="overflow-hidden rounded-xl bg-black">
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      unoptimized
      className="h-auto w-full"
    />
    </div>
  </div>
);
