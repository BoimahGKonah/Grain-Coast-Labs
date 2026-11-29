import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import {
  illustrationFor,
  illustrationNames,
} from "@/components/illustrations/Illustration";
import { Logo } from "@/components/Logo";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  Icon,
  IconTile,
  iconNames,
  PhotoPlaceholder,
  Section,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { Pill } from "@/components/ui/Pill";
import { colorGroups, radii } from "@/data/design-tokens";

export const metadata: Metadata = pageMetadata({
  title: "Style guide",
  description: "Internal reference for the Lone Star Signal design system.",
  path: "/styleguide",
  noIndex: true,
});

const typeScale = [
  {
    label: "Display · Space Grotesk 600, -0.04em",
    className:
      "font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-heading md:text-7xl",
    sample: "Built in Liberia",
  },
  {
    label: "H1 · Space Grotesk 600, -0.035em",
    className:
      "font-display text-4xl font-semibold tracking-[-0.035em] text-heading md:text-6xl",
    sample: "Intelligent solutions",
  },
  {
    label: "H2 · Space Grotesk 600, -0.03em",
    className:
      "font-display text-4xl font-semibold tracking-[-0.03em] text-heading md:text-5xl",
    sample: "What we build",
  },
  {
    label: "H3 · Space Grotesk 600",
    className:
      "font-display text-xl font-semibold tracking-tight text-heading md:text-2xl",
    sample: "Software for institutions",
  },
  {
    label: "Lead · Inter 400",
    className: "text-lg text-lead",
    sample:
      "Technology should create opportunities for everyone, regardless of location, income, education, or background.",
  },
  {
    label: "Body · Inter 400",
    className: "text-base text-body",
    sample:
      "We design, build and support digital tools for individuals, businesses, institutions and government in Liberia and beyond.",
  },
  {
    label: "Label · system monospace, uppercase",
    className:
      "font-mono text-xs font-medium uppercase tracking-[0.14em] text-heading",
    sample: "● Six divisions · One company",
  },
  {
    label: "Small · Inter 400",
    className: "text-sm text-muted",
    sample: "Monrovia, Liberia · graincoastlabs@gmail.com",
  },
];

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-6 border-t border-line pt-10"
    >
      <h2 id={id} className="text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <>
      <Container className="flex flex-col gap-16 py-12 md:py-16">
        <header className="flex flex-col gap-6">
          <Logo />
          <div className="flex flex-col gap-3">
            <Eyebrow>Design system</Eyebrow>
            <h1 className="text-4xl md:text-5xl">Lone Star Signal</h1>
            <p className="max-w-2xl text-lg text-lead">
              Every color, type style and component used on the Grain Coast Labs
              website: light paper by default, with near-black ink bands
              (.theme-ink). Press Tab to check focus rings.
            </p>
          </div>
        </header>

        <Block id="colors" title="Colors">
          {colorGroups.map((group) => (
            <div
              key={group.title}
              className={
                group.ink
                  ? "theme-ink flex flex-col gap-4 rounded-card bg-night p-6"
                  : "flex flex-col gap-4"
              }
            >
              <h3 className="text-lg">{group.title}</h3>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.colors.map((c) => (
                  <li key={c.name} className="flex flex-col gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-20 rounded-tile border border-line ${c.swatch}`}
                    />
                    <span className="font-display font-semibold text-heading">
                      {c.name}
                    </span>
                    <code className="text-sm text-lead">{c.hex}</code>
                    <span className="text-sm text-muted">{c.usage}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Block>

        <Block id="type" title="Type scale">
          <ul className="flex flex-col gap-8">
            {typeScale.map((t) => (
              <li key={t.label} className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {t.label}
                </span>
                <span className={t.className}>{t.sample}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="radii" title="Radii">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {radii.map((r) => (
              <li key={r.name} className="flex flex-col gap-2">
                <span
                  aria-hidden="true"
                  className={`h-20 border border-line-strong bg-surface-2 ${r.className}`}
                />
                <span className="font-display font-semibold text-heading">
                  {r.name} · {r.value}
                </span>
                <span className="text-sm text-muted">{r.usage}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="buttons" title="Buttons">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg">Medium</h3>
            <div className="flex flex-wrap gap-4">
              <Button icon="arrow">Primary</Button>
              <Button variant="ghost">Ghost / outline</Button>
              <Button variant="green">Green</Button>
              <Button href="/styleguide#buttons" icon="arrow">
                Link button
              </Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lg">Small</h3>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="ghost">
                Ghost / outline
              </Button>
              <Button size="sm" variant="green" icon="arrow">
                Green
              </Button>
            </div>
          </div>
        </Block>

        <Block id="pills" title="Pills and badges">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg">Static pills</h3>
            <div className="flex flex-wrap gap-2">
              <Pill>Artificial intelligence</Pill>
              <Pill>Software</Pill>
              <Pill>Cloud</Pill>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lg">Toggle pills (click to toggle)</h3>
            <div className="flex flex-wrap gap-2">
              <Pill defaultPressed>All</Pill>
              <Pill defaultPressed={false}>Government</Pill>
              <Pill defaultPressed={false}>Business</Pill>
              <Pill defaultPressed={false}>Education</Pill>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lg">Status badges</h3>
            <div className="flex flex-wrap gap-3">
              <StatusBadge status="concept" />
              <StatusBadge status="research" />
              <StatusBadge status="live" />
              <StatusBadge status="soon" />
            </div>
          </div>
        </Block>

        <Block id="cards" title="Card, icon tiles and photo placeholder">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <IconTile name="chip" />
                <StatusBadge status="concept" />
              </div>
              <h3 className="text-xl">Example service card</h3>
              <p className="text-lead">
                Cards hold one idea each: an icon tile, a short title, two lines
                of plain copy and an optional action.
              </p>
              <div>
                <Button size="sm" variant="ghost" icon="arrow">
                  Learn more
                </Button>
              </div>
            </Card>
            <PhotoPlaceholder caption="Students at a coding workshop in Monrovia, shot with consent." />
          </div>
          <div className="flex flex-wrap gap-4">
            <IconTile name="code" />
            <IconTile name="cap" tone="green" />
            <IconTile name="cloud" tone="blue" />
          </div>
        </Block>

        <Block id="icons" title="Icons">
          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {iconNames.map((name) => (
              <li
                key={name}
                className="flex flex-col items-center gap-2 rounded-tile border border-line bg-surface p-4 text-heading"
              >
                <Icon name={name} />
                <code className="text-xs text-muted">{name}</code>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="illustrations" title="Illustrations">
          <p className="max-w-2xl text-lead">
            Brand line drawings shown instead of photos until real photos (of
            real people, taken with consent) exist. Named by industry id,
            project id, or &ldquo;academy&rdquo;.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {illustrationNames.map((name) => (
              <li key={name} className="flex flex-col gap-2">
                <PhotoPlaceholder
                  caption={name}
                  aspect="aspect-video"
                  illustration={illustrationFor(name)}
                />
                <code className="text-xs text-muted">{name}</code>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="logo" title="Logo">
          <div className="flex flex-wrap items-center gap-8">
            <Logo />
            <Logo star="white" />
            <Logo hideWordmark />
          </div>
        </Block>
      </Container>

      <Section alt labelledBy="section-demo">
        <SectionHeading
          id="section-demo"
          eyebrow="Section component"
          title="Alternate background section"
          intro="Section adds consistent vertical padding and, with alt, the deep background used to separate neighbouring sections."
        />
      </Section>
    </>
  );
}
