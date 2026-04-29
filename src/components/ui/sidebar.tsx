import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/cn";
import { LayoutDashboard, Wallet, Gamepad2, CreditCard, User, ShieldAlert, Users, FileWarning, Plane, Fingerprint } from "lucide-react";

export type NavItem = {
  name: string;
  path: string;
  icon: React.ReactNode;
  isHeader?: boolean;
};

const appItems: NavItem[] = [
  { name: "Dashboard", path: "/app", icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: "Wallet", path: "/app/wallet", icon: <Wallet className="w-5 h-5" /> },
  { name: "Gaming", path: "/app/gaming", icon: <Gamepad2 className="w-5 h-5" /> },
  { name: "Payments", path: "/app/payments", icon: <CreditCard className="w-5 h-5" /> },
  { name: "Profile", path: "/app/profile", icon: <User className="w-5 h-5" /> },
];

const adminItems: NavItem[] = [
  { name: "Overview", path: "/admin/overview", icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: "Users", path: "/admin/users", icon: <Users className="w-5 h-5" /> },
  { name: "AML / COMPLIANCE", path: "", icon: null, isHeader: true },
  { name: "AML Cases", path: "/admin/aml-cases", icon: <ShieldAlert className="w-5 h-5" /> },
  { name: "SAR / STR Reports", path: "/admin/sar-reports", icon: <FileWarning className="w-5 h-5" /> },
  { name: "Travel Rule", path: "/admin/travel-rule", icon: <Plane className="w-5 h-5" /> },
  { name: "KYC Queue", path: "/admin/kyc-queue", icon: <Fingerprint className="w-5 h-5" /> },
];

export function Sidebar({ isAdmin = false }: { isAdmin?: boolean }) {
  const { pathname } = useLocation();
  const items = isAdmin ? adminItems : appItems;

  return (
    <aside className="w-[var(--sidebar-width)] bg-[var(--bg-panel)] border-r border-[var(--line)] flex flex-col h-full">
      <div className="h-[var(--navbar-height)] flex items-center px-6 border-b border-[var(--line)]">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center text-white font-bold text-lg">
            e
          </div>
          <span className="text-xl font-bold tracking-tight text-[var(--text)]">eChip</span>
          {isAdmin && <span className="ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--danger-soft)] text-[var(--danger)]">Admin</span>}
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {items.map((item, i) => {
          if (item.isHeader) {
            return (
              <div key={i} className="px-3 pt-6 pb-2 text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                {item.name}
              </div>
            );
          }
          
          const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== "/app" && item.path !== "/admin");
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--text)]"
              )}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[var(--line)]">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-[var(--bg-soft)] border border-[var(--line)] flex items-center justify-center">
            <User className="w-4 h-4 text-[var(--text-muted)]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--text)] truncate">John Doe</p>
            <p className="text-xs text-[var(--text-muted)] truncate">john@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
