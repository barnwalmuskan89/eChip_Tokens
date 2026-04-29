import { cn } from "../../lib/cn";

type Tab = {
  key: string;
  label: string;
};

export function Tabs({
  items,
  active,
  onChange,
}: {
  items: Tab[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="inline-flex rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg-soft)] p-1">
      {items.map((item) => {
        const selected = item.key === active;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChange(item.key)}
            className={cn(
              "rounded-[var(--radius-md)] px-4 py-2 text-sm font-medium transition",
              selected
                ? "bg-[var(--bg-panel)] text-[var(--text)] shadow-[var(--shadow-xs)]"
                : "text-[var(--text-muted)] hover:text-[var(--text)]",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
