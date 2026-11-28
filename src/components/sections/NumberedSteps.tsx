type Step = { name: string; text: string };

type NumberedStepsProps = {
  steps: Step[];
  /** Columns on large screens. */
  columns?: 4 | 5;
};

const columnClass = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Ordered steps with large numbers and a cyan rule, e.g. a process. */
export function NumberedSteps({ steps, columns = 4 }: NumberedStepsProps) {
  return (
    <ol className={`grid gap-6 md:grid-cols-2 ${columnClass[columns]}`}>
      {steps.map((step, i) => (
        <li key={step.name} className="flex flex-col gap-3 border-t-2 border-accent/60 pt-5">
          <span
            aria-hidden="true"
            className="font-display text-sm font-semibold tracking-[0.16em] text-accent"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl">{step.name}</h3>
          <p className="text-lead">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
