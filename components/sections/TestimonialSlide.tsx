import Image from "next/image";
import { testimonials } from "@/content/site-content";

interface TestimonialSlideProps {
  item: (typeof testimonials)[number];
}

export const TestimonialSlide = ({ item }: TestimonialSlideProps) => (
  <div className="opinion-slide hidden overflow-x-auto rounded-xl bg-black">
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      unoptimized
      className="h-auto w-full min-w-[640px] sm:min-w-0"
    />
  </div>
);
