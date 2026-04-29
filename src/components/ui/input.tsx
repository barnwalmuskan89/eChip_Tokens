import React from "react";
import { cn } from "../../lib/cn";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, Props>(function Input(
  { label, hint, error, className, ...props },
  ref,
) {
  return (
    <label className="block">
      {label ? <div className="mb-2 text-sm font-medium text-[var(--text-soft)]">{label}</div> : null}
      <input
        ref={ref}
        className={cn(
          "w-full rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-3 text-sm text-[var(--text)] shadow-[var(--shadow-xs)] transition-colors",
          "placeholder:text-[var(--text-muted)]",
          error ? "border-[var(--danger)]" : "focus:border-[var(--primary)]",
          className,
        )}
        {...props}
      />
      {error ? (
        <div className="mt-2 text-sm text-[var(--danger)]">{error}</div>
      ) : hint ? (
        <div className="mt-2 text-sm text-[var(--text-muted)]">{hint}</div>
      ) : null}
    </label>
  );
});
