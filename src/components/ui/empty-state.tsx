import { Button } from "./button";

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="grid min-h-[260px] place-items-center rounded-[var(--radius-xl)] border border-dashed border-[var(--line-strong)] bg-[var(--bg-soft)] p-8 text-center">
      <div className="max-w-md">
        <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-[var(--primary-soft)]" />
        <h3 className="text-lg font-semibold text-[var(--text)]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{description}</p>
        {actionLabel && onAction ? (
          <div className="mt-5">
            <Button onClick={onAction}>{actionLabel}</Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
