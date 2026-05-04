import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  ShoppingBag,
  Calendar,
  LogOut,
  GraduationCap,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { type ReactNode } from "react";

type Item = { to: string; label: string; icon: ReactNode; end?: boolean };

export default function Sidebar({ extra = [] }: { extra?: Item[] }) {
  const { user, signOut } = useApp();
  const navigate = useNavigate();

  const base: Item[] = [
    {
      to: "/dashboard",
      label: "Home",
      icon: <Home className="h-4 w-4" />,
      end: true,
    },
    {
      to: "/dashboard/purchases",
      label: "Purchases",
      icon: <ShoppingBag className="h-4 w-4" />,
    },
  ];

  return (
    <aside className="hidden md:flex md:w-64 shrink-0 flex-col border-r border-border bg-card">
      <div className="px-6 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-hero flex items-center justify-center text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-bold tracking-tight">CloudWallet</div>
            <div className="text-xs text-muted-foreground">
              Learn. Earn. Own.
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {[...base, ...extra].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {user && (
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="h-9 w-9 rounded-full bg-gradient-card flex items-center justify-center text-sm font-bold text-primary">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{user.name}</div>
              <div className="text-xs text-muted-foreground truncate">
                {user.email}
              </div>
            </div>
            <button
              onClick={() => {
                signOut();
                navigate("/");
              }}
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
      <div className="h-24" />
    </aside>
  );
}

export { Calendar as CalendarIcon };
