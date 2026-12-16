import { system } from "@/content/site-content";

export const ResponseVisual = () => {
  const { time, unit, from, to, label } = system.response;

  return (
    <div className="text-center">
      <p className="font-display text-7xl font-extrabold tracking-tight text-green-ink sm:text-8xl">
        {time}
      </p>
      <p className="mt-1 text-base font-semibold text-ink">{unit}</p>
      <div className="mx-auto mt-7 max-w-sm">
        <div className="h-2 rounded-full bg-gradient-to-r from-green/40 via-green to-green/40 shadow-[0_0_24px_-2px] shadow-green/60" />
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{from}</span>
          <span className="font-semibold text-green-ink">{label}</span>
          <span>{to}</span>
        </div>
      </div>
    </div>
  );
};
