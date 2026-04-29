import { useUIStore } from "../../store/ui-store";
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "../../lib/cn";

export function Toaster() {
  const toasts = useUIStore((s) => s.toasts);
  const dismissToast = useUIStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-0 right-0 z-[var(--z-toast)] p-4 sm:p-6 flex flex-col gap-3 pointer-events-none w-full sm:w-auto max-w-[420px]">
      {toasts.map((toast) => {
        const toneColors = {
          info: "border-[var(--info)]/20 bg-[var(--info-soft)] text-[var(--info)]",
          success: "border-[var(--success)]/20 bg-[var(--success-soft)] text-[var(--success)]",
          warning: "border-[var(--warning)]/20 bg-[var(--warning-soft)] text-[var(--warning)]",
          danger: "border-[var(--danger)]/20 bg-[var(--danger-soft)] text-[var(--danger)]",
        };

        const Icons = {
          info: Info,
          success: CheckCircle2,
          warning: AlertTriangle,
          danger: AlertCircle,
        };

        const Icon = Icons[toast.tone || "info"];
        const colorClass = toneColors[toast.tone || "info"];

        return (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto flex w-full items-start gap-3 rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-lg)] backdrop-blur-md animate-in slide-in-from-bottom-5",
              colorClass
            )}
          >
            <Icon className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description && (
                <p className="mt-1 text-sm opacity-90">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="shrink-0 rounded-full p-1 hover:bg-white/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
