import Image from "next/image";
import { system } from "@/content/site-content";
import { communitySlots } from "@/components/sections/constants";
import { cn } from "@/lib/utils";

export const CommunityVisual = () => (
  <div className="relative h-64">
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full text-green-ink/40"
    >
      {communitySlots.map((slot) => (
        <line
          key={slot.position}
          x1="50"
          y1="50"
          x2={slot.x}
          y2={slot.y}
          stroke="currentColor"
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
    <span className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(186,255,114,0.22),transparent)]" />
    <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-green/60 bg-[#0a0a0a] shadow-[0_0_48px_-8px] shadow-green/70">
      <Image src="/jw-logo-mark.png" alt="" width={38} height={52} className="h-11 w-auto" />
    </span>
    <ul>
      {system.community.nodes.map((node, i) => (
        <li
          key={node}
          className={cn(
            "absolute max-w-[46%] rounded-full border border-green/30 bg-surface px-2.5 py-1.5 text-[11px] font-medium text-ink sm:text-xs",
            communitySlots[i].position
          )}
        >
          <span className="text-green-ink"># </span>
          {node}
        </li>
      ))}
    </ul>
  </div>
);
