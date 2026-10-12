import { ButtonLink } from "@/components/ui/Button";
import { TraceField } from "@/components/ui/TraceField";
import { t } from "@/i18n";

export default function NotFound() {
  return (
    <section className="on-dark surface-night relative overflow-hidden">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <TraceField layout="hero" className="opacity-70" />
      <div className="shell relative flex min-h-[44rem] flex-col justify-center pb-24 pt-40">
        <p className="rise-in font-display text-[clamp(6rem,18vw,13rem)] font-semibold leading-none tracking-[-0.05em]">
          <span className="text-glow">404</span>
        </p>
        <h1 className="t-h2 rise-in mt-4 max-w-[18ch]" style={{ animationDelay: "0.1s" }}>
          This page is not on the timetable.
        </h1>
        <p className="t-lead rise-in mt-5 max-w-[48ch] text-white/75" style={{ animationDelay: "0.2s" }}>
          The address may be mistyped, or the page may have moved. The program catalogue is a good place to pick up the trail.
        </p>
        <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
          <ButtonLink href="/programs" size="lg" arrow>
            {t.actions.explorePrograms}
          </ButtonLink>
          <ButtonLink href="/" size="lg" variant="outline-light">
            {t.actions.backHome}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
