import { noSignals } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SignalColumn } from "@/components/sections/SignalColumn";

export const NoSignals = () => (
  <section className="py-14 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading
        eyebrow={noSignals.eyebrow}
        title={noSignals.title}
        accent={noSignals.accent}
        description={noSignals.description}
      />
      <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2">
        {noSignals.columns.map((column) => (
          <SignalColumn key={column.title} column={column} />
        ))}
      </div>
    </div>
  </section>
);
