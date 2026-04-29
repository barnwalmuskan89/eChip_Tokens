import { Bell, Search, Menu } from "lucide-react";
import { Button } from "./button";
import { useUIStore } from "../../store/ui-store";

export function Navbar() {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const setSidebarOpen = useUIStore((s) => s.setSidebarOpen);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <header className="h-[var(--navbar-height)] bg-[var(--bg)]/80 backdrop-blur-md border-b border-[var(--line)] sticky top-0 z-[var(--z-navbar)] flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={toggleSidebar}>
          <Menu className="w-5 h-5" />
        </Button>
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 h-9 pl-9 pr-4 rounded-full bg-[var(--bg-soft)] border border-[var(--line)] text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--danger)]" />
        </Button>
        <Button variant="secondary" size="sm">
          Connect Wallet
        </Button>
      </div>
    </header>
  );
}
