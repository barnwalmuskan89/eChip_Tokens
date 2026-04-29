import { Card } from "./card";
import { cn } from "../../lib/cn";

export function StatCard({
  title,
  value,
  trend,
  trendLabel,
  icon,
}: {
  title: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  icon?: React.ReactNode;
}) {
  const isPositive = trend !== undefined && trend > 0;
  const isNegative = trend !== undefined && trend < 0;

  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-[var(--text-muted)]">{title}</h3>
        {icon && <div className="text-[var(--text-muted)] p-2 bg-[var(--bg-soft)] rounded-[var(--radius-md)]">{icon}</div>}
      </div>
      <div className="mt-auto">
        <div className="text-2xl font-bold text-[var(--text)] tracking-tight">{value}</div>
        {trend !== undefined && (
          <div className="mt-2 flex items-center text-xs">
            <span
              className={cn(
                "font-semibold flex items-center px-1.5 py-0.5 rounded-[var(--radius-sm)]",
                isPositive ? "text-[var(--success)] bg-[var(--success-soft)]" : "",
                isNegative ? "text-[var(--danger)] bg-[var(--danger-soft)]" : "",
                !isPositive && !isNegative ? "text-[var(--text-muted)] bg-[var(--bg-soft)]" : ""
              )}
            >
              {isPositive ? "+" : ""}
              {trend}%
            </span>
            {trendLabel && <span className="ml-2 text-[var(--text-muted)]">{trendLabel}</span>}
          </div>
        )}
      </div>
    </Card>
  );
}
