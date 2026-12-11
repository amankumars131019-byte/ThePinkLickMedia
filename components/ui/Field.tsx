import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const fieldLabel = "type-mono-label text-ink-black";
const control =
  "w-full rounded-md border bg-input-surface px-4 text-body-md text-ink-black placeholder:text-muted-grey transition-colors duration-180 focus:border-hot-pink focus:bg-pure-white focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-hot-pink";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-body-sm text-deep-magenta">
      {message}
    </p>
  );
}

type WrapProps = { label: string; htmlFor: string; error?: string; optional?: boolean; children: ReactNode; className?: string };
export function Field({ label, htmlFor, error, optional, children, className }: WrapProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={cn(fieldLabel, "mb-3 block")}>
        {label}
        {optional && <span className="ml-2 font-normal text-muted-grey normal-case tracking-normal">(optional)</span>}
      </label>
      {children}
      <FieldError id={`${htmlFor}-error`} message={error} />
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<"input"> & { invalid?: boolean }>(function Input(
  { className, invalid, ...props },
  ref,
) {
  return <input ref={ref} className={cn(control, "h-14", invalid ? "border-deep-magenta" : "border-light-outline", className)} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<"textarea"> & { invalid?: boolean }>(function Textarea(
  { className, invalid, ...props },
  ref,
) {
  return <textarea ref={ref} className={cn(control, "min-h-32 resize-y py-4", invalid ? "border-deep-magenta" : "border-light-outline", className)} {...props} />;
});

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<"select"> & { invalid?: boolean }>(function Select(
  { className, invalid, children, ...props },
  ref,
) {
  return (
    <div className="relative">
      <select ref={ref} className={cn(control, "h-14 appearance-none pr-10", invalid ? "border-deep-magenta" : "border-light-outline", className)} {...props}>
        {children}
      </select>
      <svg className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-grey" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
});
