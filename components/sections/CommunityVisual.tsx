import { system } from "@/content/site-content";

export const CommunityVisual = () => (
  <div className="flex flex-col items-center">
    <span className="rounded-xl bg-green px-4 py-2 text-sm font-bold text-[#06110b] shadow-[0_0_32px_-6px] shadow-green/70">
      {system.community.center}
    </span>
    <span className="h-5 w-px bg-green/50" />
    <ul className="grid w-full grid-cols-2 gap-2 border-t border-green/50 pt-3">
      {system.community.nodes.map((node) => (
        <li
          key={node}
          className="rounded-xl border border-green/25 bg-green/5 px-2 py-2 text-center text-xs text-ink"
        >
          {node}
        </li>
      ))}
    </ul>
  </div>
);
