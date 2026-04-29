import React, { useState } from "react";
import { cn } from "../../lib/cn";

export function Tooltip({
  children,
  content,
  position = "top",
}: {
  children: React.ReactNode;
  content: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
}) {
  const [isVisible, setIsVisible] = useState(false);

  const posClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={cn(
            "absolute z-[var(--z-tooltip)] w-max max-w-xs px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-[var(--radius-sm)] shadow-[var(--shadow-sm)] dark:bg-white dark:text-gray-900 pointer-events-none animate-in fade-in zoom-in-95 duration-150",
            posClasses[position]
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
}
