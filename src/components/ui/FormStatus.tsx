import type { SubmitStatus } from "@/lib/use-form-submit";

/**
 * Live region under a form: error summary (in the danger colour) or nothing.
 * Success is handled by each form, which replaces itself with a message.
 */
export function FormStatus({ status, message }: { status: SubmitStatus; message: string }) {
  return (
    <p role="alert" className="text-sm font-medium text-danger empty:hidden">
      {status === "error" ? message : ""}
    </p>
  );
}
