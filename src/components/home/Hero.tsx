import { Button, Container, Eyebrow } from "@/components/ui";
import { hero } from "@/content/home";
import { Constellation } from "./Constellation";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line">
      <Container className="flex flex-col gap-10 pt-14 pb-14 md:pt-20 md:pb-20 lg:pt-24">
        <Eyebrow>{hero.badge}</Eyebrow>

        {/* Full-width headline, editorial scale: one line per phrase on desktop */}
        <h1
          id="hero-heading"
          className="text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-7xl xl:text-[5.5rem]"
        >
          {hero.title.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="block text-accent">{hero.title.highlight}</span>
        </h1>

        <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          {/* Left: the promise */}
          <p className="max-w-2xl text-lg text-lead md:text-xl">{hero.intro}</p>

          {/* Right: the actions */}
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href} icon="arrow">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="ghost">
                {hero.secondaryCta.label}
              </Button>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 font-mono text-xs uppercase tracking-[0.1em] text-lead">
              {hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-green"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Signature strip, edge to edge: the constellation on an ink tile, then
          the three principles. gap-px over bg-line draws the hairlines. */}
      <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <div className="theme-ink relative isolate flex items-center justify-center overflow-hidden bg-night p-8 sm:col-span-2 lg:col-span-1 lg:aspect-square">
          <div
            aria-hidden="true"
            className="bg-hero-glow pointer-events-none absolute inset-[-10%] -z-10"
          />
          <Constellation
            label={hero.constellationLabel}
            className="w-full max-w-[360px]"
          />
        </div>
        {hero.principles.map((item, i) => (
          <div
            key={item.title}
            className="flex flex-col justify-between gap-10 bg-night p-6 md:p-8 lg:aspect-square"
          >
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {String(i + 1).padStart(2, "0")} /{" "}
              {String(hero.principles.length).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2">
              <p className="font-display text-2xl font-semibold tracking-tight text-heading md:text-3xl">
                {item.title}
              </p>
              {/* Two-line minimum keeps the three titles level on desktop */}
              <p className="text-lead lg:min-h-[3.25rem]">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
