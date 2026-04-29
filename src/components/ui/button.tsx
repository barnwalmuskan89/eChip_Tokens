import React from "react";
import { cn } from "../../lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "success";
type ButtonSize = "sm" | "md" | "lg" | "icon";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

const variantMap: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--primary)] text-[var(--text-inverse)] border-transparent hover:bg-[var(--primary-strong)]",
  secondary:
    "bg-[var(--secondary-soft)] text-[var(--text)] border-[var(--line)] hover:bg-[var(--secondary)]/20",
  ghost:
    "bg-transparent text-[var(--text)] border-transparent hover:bg-white/5 dark:hover:bg-white/5",
  danger: "bg-[var(--danger)] text-white border-transparent hover:brightness-95",
  success: "bg-[var(--success)] text-[var(--text-inverse)] border-transparent hover:brightness-95",
};

const sizeMap: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm rounded-[var(--radius-sm)]",
  md: "h-11 px-4 text-sm rounded-[var(--radius-md)]",
  lg: "h-12 px-5 text-base rounded-[var(--radius-md)]",
  icon: "h-10 w-10 rounded-[var(--radius-md)] p-0",
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", size = "md", leftIcon, rightIcon, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 border font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        "shadow-[var(--shadow-xs)] active:translate-y-px",
        variantMap[variant],
        sizeMap[size],
        className,
      )}
      {...props}
    >
      {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
      {children ? <span>{children}</span> : null}
      {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </button>
  );
});
