import React from "react";
import { Sidebar } from "./sidebar";
import { Navbar } from "./navbar";
import { useUIStore } from "../../store/ui-store";
import { cn } from "../../lib/cn";

export function AppShell({ children, isAdmin = false }: { children: React.ReactNode; isAdmin?: boolean }) {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

  return (
    <div className="flex h-screen bg-[var(--bg)] text-[var(--text)] overflow-hidden">
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-[var(--z-sidebar)] transform transition-transform duration-300 lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <Sidebar isAdmin={isAdmin} />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[25] lg:hidden backdrop-blur-sm"
          onClick={() => useUIStore.getState().setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-col flex-1 min-w-0">
        <Navbar />
        <main className="flex-1 overflow-auto p-4 lg:p-8 bg-gradient-to-br from-transparent to-[var(--bg-soft)]">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
