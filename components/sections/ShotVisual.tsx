import Image from "next/image";

interface ShotVisualProps {
  image: { src: string; alt: string; width: number; height: number };
  large?: boolean;
}

export const ShotVisual = ({ image, large }: ShotVisualProps) => (
  <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border bg-black">
    <Image {...image} unoptimized alt={image.alt} className={large ? "h-auto w-full object-contain sm:h-[28rem]" : "h-64 w-full object-contain"} />
  </div>
);
