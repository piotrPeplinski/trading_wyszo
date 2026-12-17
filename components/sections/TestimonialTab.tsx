import Image from "next/image";
import { testimonials } from "@/content/site-content";

interface TestimonialTabProps {
  item: (typeof testimonials)[number];
  defaultChecked: boolean;
}

export const TestimonialTab = ({ item, defaultChecked }: TestimonialTabProps) => (
  <label className="opinion-tab flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-surface p-2.5 pr-4 transition-colors hover:border-green/50 has-[:checked]:border-green/60 has-[:checked]:bg-green/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-green">
    <input type="radio" name="opinia" defaultChecked={defaultChecked} className="sr-only" />
    <Image
      src={item.avatar}
      alt=""
      width={38}
      height={38}
      unoptimized
      className="h-9 w-9 rounded-full"
    />
    <span>
      <span className="block text-sm font-semibold text-ink">{item.name}</span>
      <span className="block text-xs text-muted">{item.date}</span>
    </span>
  </label>
);
