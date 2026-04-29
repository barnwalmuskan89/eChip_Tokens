import React from "react";
import { cn } from "../../lib/cn";

type Column<T> = {
  key: string;
  header: React.ReactNode;
  render?: (row: T) => React.ReactNode;
};

type Props<T> = {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  className?: string;
};

export function DataTable<T>({ columns, data, keyExtractor, className }: Props<T>) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--line)] surface", className)}>
      <table className="w-full text-left text-sm text-[var(--text)]">
        <thead className="bg-[var(--bg-soft)] text-xs uppercase text-[var(--text-muted)] border-b border-[var(--line)]">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-6 py-4 font-medium">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)] bg-[var(--bg-panel)]">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-8 text-center text-[var(--text-muted)]">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={keyExtractor(row)} className="hover:bg-white/5 dark:hover:bg-white/5 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4">
                    {col.render ? col.render(row) : (row as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
