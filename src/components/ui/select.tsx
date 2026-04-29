import React from "react";

type Option = { label: string; value: string };

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: Option[];
  error?: string;
};

export function Select({ label, options, error, ...props }: Props) {
  return (
    <label className="block">
      {label ? <div className="mb-2 text-sm font-medium text-[var(--text-soft)]">{label}</div> : null}
      <select
        className="w-full rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-3 text-sm text-[var(--text)] shadow-[var(--shadow-xs)]"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-black">
            {option.label}
          </option>
        ))}
      </select>
      {error ? <div className="mt-2 text-sm text-[var(--danger)]">{error}</div> : null}
    </label>
  );
}
