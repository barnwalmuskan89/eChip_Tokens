import React, { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "./button";
import { cn } from "../../lib/cn";

export function Drawer({
  isOpen,
  onClose,
  title,
  children,
  position = "right",
  className,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position?: "left" | "right";
  className?: string;
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[var(--z-drawer)] flex">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div
        className={cn(
          "absolute top-0 bottom-0 w-full max-w-md bg-[var(--bg-elevated)] shadow-[var(--shadow-2xl)] transition-transform duration-300 flex flex-col",
          position === "right" ? "right-0 translate-x-0" : "left-0 translate-x-0",
          className
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-[var(--line)]">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--text)]">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 rounded-full">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}
