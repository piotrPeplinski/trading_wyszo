import Image from "next/image";

interface ShotVisualProps {
  image: { src: string; alt: string; width: number; height: number };
}

export const ShotVisual = ({ image }: ShotVisualProps) => (
  <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border bg-black">
    <Image {...image} unoptimized alt={image.alt} className="h-64 w-full object-contain" />
  </div>
);
