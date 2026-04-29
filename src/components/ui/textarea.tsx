import React from "react";

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
};

export function Textarea({ label, hint, ...props }: Props) {
  return (
    <label className="block">
      {label ? <div className="mb-2 text-sm font-medium text-[var(--text-soft)]">{label}</div> : null}
      <textarea
        className="min-h-[120px] w-full rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-3 text-sm text-[var(--text)]"
        {...props}
      />
      {hint ? <div className="mt-2 text-sm text-[var(--text-muted)]">{hint}</div> : null}
    </label>
  );
}
