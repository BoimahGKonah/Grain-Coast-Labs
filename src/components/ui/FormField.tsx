import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

const controlClass =
  "w-full min-w-0 rounded-control border bg-surface px-4 text-body placeholder:text-muted aria-[invalid=true]:border-danger";

/** ids of the hint and error paragraphs, for aria-describedby. */
function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="text-sm font-medium text-danger">
      {error}
    </p>
  );
}

type FieldWrapperProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

function FieldWrapper({ id, label, required, hint, error, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-body">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        ) : (
          <span className="text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      <FieldError id={id} error={error} />
    </div>
  );
}

type CommonFieldProps = {
  id: string;
  label: string;
  hint?: string;
  /** Error message shown under the field; also marks it aria-invalid. */
  error?: string;
};

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & CommonFieldProps;

/** Labelled text input. Required fields show a "*"; others say "(optional)". */
export function TextField({ id, label, hint, error, required, className, ...rest }: TextFieldProps) {
  return (
    <FieldWrapper id={id} label={label} required={required} hint={hint} error={error}>
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(controlClass, "min-h-12 border-line-input", className)}
        {...rest}
      />
    </FieldWrapper>
  );
}

type TextAreaFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> &
  CommonFieldProps;

/** Labelled multi-line text input. */
export function TextAreaField({
  id,
  label,
  hint,
  error,
  required,
  className,
  rows = 6,
  ...rest
}: TextAreaFieldProps) {
  return (
    <FieldWrapper id={id} label={label} required={required} hint={hint} error={error}>
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(controlClass, "border-line-input py-3 leading-relaxed", className)}
        {...rest}
      />
    </FieldWrapper>
  );
}

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> &
  CommonFieldProps & {
    /** Text for the empty first option. */
    placeholder?: string;
    /** Let people go back to "no choice" (for optional selects). */
    allowEmpty?: boolean;
    options: readonly (string | { value: string; label: string })[];
  };

/** Labelled select. */
export function SelectField({
  id,
  label,
  hint,
  error,
  required,
  placeholder = "Choose one",
  allowEmpty = false,
  options,
  className,
  ...rest
}: SelectFieldProps) {
  return (
    <FieldWrapper id={id} label={label} required={required} hint={hint} error={error}>
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(controlClass, "min-h-12 border-line-input appearance-auto", className)}
        defaultValue=""
        {...rest}
      >
        <option value="" disabled={!allowEmpty}>
          {placeholder}
        </option>
        {options.map((option) => {
          const { value, label: text } =
            typeof option === "string" ? { value: option, label: option } : option;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    </FieldWrapper>
  );
}

type CheckboxFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> & {
  id: string;
  label: ReactNode;
  error?: string;
};

/** A checkbox with its label beside it, e.g. a consent box. */
export function CheckboxField({ id, label, error, required, ...rest }: CheckboxFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        {/* The 24px box sits in a 44px-tall clickable row via the label. */}
        <input
          id={id}
          type="checkbox"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-6 shrink-0 accent-accent"
          {...rest}
        />
        <label htmlFor={id} className="min-h-11 text-sm text-body">
          {label}
          {required ? (
            <span aria-hidden="true" className="text-accent">
              {" "}
              *
            </span>
          ) : null}
        </label>
      </div>
      <FieldError id={id} error={error} />
    </div>
  );
}

/**
 * Hidden "honeypot" field. People never see or fill it; many bots do, and
 * the server then quietly discards the submission.
 */
export function HoneypotField({ name = "website" }: { name?: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
