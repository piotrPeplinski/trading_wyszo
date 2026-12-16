import Image from "next/image";
import { system } from "@/content/site-content";

export const CommunityVisual = () => {
  const { image } = system.community;

  return (
    <div className="flex h-64 justify-center overflow-hidden bg-[radial-gradient(closest-side,rgba(186,255,114,0.1),transparent)]">
      <Image
        {...image}
        unoptimized
        alt={image.alt}
        className="h-auto w-[250px] self-start rounded-xl border border-green/20 [mask-image:linear-gradient(#000_25%,transparent_44%)]"
      />
    </div>
  );
};
