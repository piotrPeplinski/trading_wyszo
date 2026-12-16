import Image from "next/image";
import { testimonials } from "@/content/site-content";

interface TestimonialShotProps {
  image: (typeof testimonials)[number];
}

export const TestimonialShot = ({ image }: TestimonialShotProps) => (
  <div className="overflow-x-auto rounded-2xl border border-border bg-black">
    <a href={image.src} target="_blank" rel="noopener noreferrer" className="block min-w-[680px] sm:min-w-0">
      <Image {...image} unoptimized alt={image.alt} className="h-auto w-full" />
    </a>
  </div>
);
