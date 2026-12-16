import { memberAreas } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { memberIcons } from "@/components/sections/constants";

export const MemberArea = () => (
  <section id="srodek" className="py-14 sm:py-24">
    <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <SectionHeading
        eyebrow="W środku"
        title="Wszystko w jednym miejscu."
        description="Nie tylko kurs — codzienne analizy, spójne community i możliwość codziennej pracy ze mną."
        className="lg:sticky lg:top-28 lg:self-start"
      />

      <ul className="divide-y divide-border border-y border-border">
        {memberAreas.map((area) => {
          const Icon = memberIcons[area.icon];
          return (
            <li key={area.title} className="flex items-start gap-5 py-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green/10 text-green-ink">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{area.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                  {area.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);
