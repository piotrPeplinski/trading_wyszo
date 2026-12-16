import { hero } from "@/content/site-content";
import { buttonClasses } from "@/components/ui/Button";

export const FinalCta = () => (
  <section className="px-4 pb-16 sm:px-6 sm:pb-24">
    <div className="mx-auto max-w-6xl rounded-3xl border border-green/30 bg-[radial-gradient(70%_120%_at_50%_0%,rgba(186,255,114,0.16),transparent)] px-6 py-14 text-center sm:py-20">
      <h2 className="mx-auto max-w-3xl font-display text-3xl leading-[1.1] text-ink sm:text-5xl">
        {hero.headline[0]} {hero.headline[1]}{" "}
        <span className="accent">{hero.shimmerWord}</span>
      </h2>
      <a href="#cennik" className={buttonClasses("primary", "lg", "mt-8")}>
        {hero.ctaPrimary}
      </a>
    </div>
  </section>
);
