import { useLocation, Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function Breadcrumb() {
  const { pathname } = useLocation();
  const parts = pathname.split("/").filter(Boolean);

  if (parts.length === 0) return null;

  return (
    <nav className="mb-4 flex text-sm text-[var(--text-muted)]" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
        <li className="inline-flex items-center">
          <Link to="/" className="hover:text-[var(--text)] transition-colors">
            Home
          </Link>
        </li>
        {parts.map((part, index) => {
          const isLast = index === parts.length - 1;
          const to = `/${parts.slice(0, index + 1).join("/")}`;
          const title = part.charAt(0).toUpperCase() + part.slice(1);

          return (
            <li key={to}>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                {isLast ? (
                  <span className="text-[var(--text)] font-medium" aria-current="page">
                    {title}
                  </span>
                ) : (
                  <Link to={to} className="hover:text-[var(--text)] transition-colors">
                    {title}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
