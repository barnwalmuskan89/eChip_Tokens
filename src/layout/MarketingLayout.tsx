import { Outlet, Link, useLocation } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useTheme } from "../app/providers/theme-provider";
import { ChevronDown, Sun, Moon } from "lucide-react";

function NavDropdown({ title, items, currentPath }: { title: string; items: { label: string; href: string }[]; currentPath: string }) {
  const isActive = items.some(item => currentPath.startsWith(item.href) && item.href !== "#" && item.href !== "/");

  return (
    <div className="relative group h-full flex items-center">
      <button className={`flex items-center gap-1 px-3 h-full text-sm font-medium transition-colors relative ${isActive ? 'text-[#EBF3FF]' : 'text-[var(--text-soft)] hover:text-[var(--text)]'}`}>
        {title} <ChevronDown className="h-3 w-3 opacity-50 group-hover:rotate-180 transition-transform" />
        {isActive && (
          <div className="absolute bottom-0 left-3 right-3 h-[3px] bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] rounded-t-full shadow-[0_-2px_10px_rgba(77,163,255,0.5)] pointer-events-none" />
        )}
      </button>
      <div className="absolute top-[calc(100%+16px)] left-0 w-48 rounded-[var(--radius-xl)] bg-[var(--bg-panel)] border border-[var(--line)] shadow-[var(--shadow-md)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[var(--z-navbar)]">
        <div className="p-2 flex flex-col gap-1">
          {items.map((item, i) => {
            const isItemActive = currentPath === item.href;
            return (
              <Link key={i} to={item.href} className={`px-3 py-2 text-sm rounded-[var(--radius-md)] transition-colors ${isItemActive ? 'bg-[rgba(77,163,255,0.1)] text-[#4DA3FF] font-semibold' : 'text-[var(--text-soft)] hover:text-[var(--text)] hover:bg-[var(--bg-soft)]'}`}>
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function MarketingLayout() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const currentPath = location.pathname;

  const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
    const isActive = currentPath === to;
    return (
      <Link to={to} className={`px-3 h-full flex items-center text-sm font-medium transition-colors relative ${isActive ? 'text-[#EBF3FF]' : 'text-[var(--text-soft)] hover:text-[var(--text)]'}`}>
        {children}
        {isActive && (
          <div className="absolute bottom-0 left-3 right-3 h-[3px] bg-gradient-to-r from-[#4DA3FF] to-[#A581DF] rounded-t-full shadow-[0_-2px_10px_rgba(77,163,255,0.5)] pointer-events-none" />
        )}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-[var(--z-navbar)] border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-8">

          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
              <span className="text-sm font-bold text-white">eC</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-[var(--text)]">eChipTokens</span>
            <span className="ml-1 inline-flex items-center justify-center rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
              BETA
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 h-full relative">
            <NavDropdown title="Ecosystem" currentPath={currentPath} items={[
              { label: "eChip Token", href: "/ecosystem/token" },
              { label: "Wallet", href: "/ecosystem/wallet" },
              { label: "Gaming Platform", href: "/ecosystem/gaming-platform" },
              { label: "Payments (On/Off Ramp)", href: "/ecosystem/payments" },
            ]} />
            <NavDropdown title="Products" currentPath={currentPath} items={[
              { label: "Web App", href: "/products/web-app" },
              { label: "Mobile App", href: "/products/mobile-app" },
              { label: "Merchant Tools", href: "/products/merchant-tools" },
            ]} />
            <NavDropdown title="Gaming" currentPath={currentPath} items={[
              { label: "Lobby Preview", href: "/gaming/lobby" },
              { label: "Game Pages", href: "/gaming/games" },
            ]} />
            <NavDropdown title="Developers" currentPath={currentPath} items={[
              { label: "API Docs", href: "/developers/api" },
              { label: "SDKs", href: "/developers/sdks" },
            ]} />
            <NavDropdown title="Compliance" currentPath={currentPath} items={[
              { label: "AML Policy", href: "/compliance/aml" },
              { label: "KYC Policy", href: "/compliance/kyc" },
              { label: "Terms of Service", href: "/compliance/terms" },
              { label: "Privacy Policy", href: "/compliance/privacy" },
            ]} />
            <NavLink to="/pricing">Pricing</NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="flex h-8 w-8 items-center justify-center rounded-[10px] text-[var(--text-soft)] hover:text-[var(--text)] hover:bg-[var(--bg-soft)] transition-colors">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden sm:block px-4 py-2 text-sm font-medium text-[var(--text-soft)] hover:text-[var(--text)] transition-colors">
              Login
            </Link>
            <Link to="/register">
              <Button className="h-9 px-5 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] border-0 text-white rounded-[14px]">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
