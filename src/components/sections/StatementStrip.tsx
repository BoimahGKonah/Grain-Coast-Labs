import { Eyebrow, Section } from "@/components/ui";

type Statement = { label: string; text: string };

type StatementStripProps = {
  items: Statement[];
  /** Accessible name for the strip, which has no single visible heading. */
  label: string;
  /** Deep background (default) or night. */
  alt?: boolean;
};

/** Three short labelled statements side by side, e.g. Mission / Vision / … */
export function StatementStrip({ items, label, alt = true }: StatementStripProps) {
  return (
    <Section alt={alt} label={label} className="border-y border-line">
      <div className="grid gap-10 md:grid-cols-3 md:gap-0">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-3 md:border-l md:border-line md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
          >
            <Eyebrow as="h2">{item.label}</Eyebrow>
            <p className="text-lg text-body">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
