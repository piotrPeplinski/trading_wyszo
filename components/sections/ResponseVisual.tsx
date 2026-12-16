import { system } from "@/content/site-content";

export const ResponseVisual = () => {
  const { time, unit } = system.response;

  return (
    <div className="text-center">
      <p className="font-display text-7xl font-extrabold tracking-tight text-green-ink sm:text-9xl">
        {time}
      </p>
      <p className="mt-1 text-lg font-semibold text-ink">{unit}</p>
    </div>
  );
};
