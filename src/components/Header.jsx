import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import {
  Menu, X, Moon, Sun, Plus, LogOut, LayoutDashboard, BarChart3, ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import Brand from "./Brand";
import { decryptData } from "./helpers/secure";
import { logoutUser } from "@/lib/api";
import { cn } from "@/lib/utils";

const links = [
  { to: "/home", label: "Workspace" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/analytics", label: "Analytics" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex size-9 items-center justify-center rounded-lg border border-border/70 bg-background/50 text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
    >
      {mounted ? (
        resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />
      ) : (
        <span className="size-4" />
      )}
    </button>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const userMenuRef = useRef(null);

  // Close the profile menu on outside click / Escape / navigation.
  useEffect(() => {
    if (!userMenu) return undefined;
    const onPointerDown = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenu(false);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setUserMenu(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [userMenu]);

  useEffect(() => {
    setUserMenu(false);
    setMenuOpen(false);
  }, [location.pathname]);

  // Re-read the signed-in user on every navigation (login/logout happen via
  // SPA navigation without a reload) and when another tab changes it.
  useEffect(() => {
    const readUser = () => {
      try {
        setUser(decryptData(localStorage.getItem("user")));
      } catch {
        setUser(null);
      }
    };
    readUser();
    window.addEventListener("storage", readUser);
    return () => window.removeEventListener("storage", readUser);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // Still clear local state so the user is never stuck.
    }
    localStorage.removeItem("user");
    setUser(null);
    setUserMenu(false);
    toast.success("Signed out successfully");
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    cn(
      "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-[14px] h-0.5 rounded-full bg-gradient-to-r from-chart-1 to-chart-2" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/home"
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-chart-1 via-chart-3 to-chart-2 px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-chart-3/20 transition hover:brightness-110 sm:inline-flex"
          >
            <Plus className="size-4" />
            New link
          </Link>

          {user ? (
            <div ref={userMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={userMenu}
                onClick={() => setUserMenu((open) => !open)}
                className="flex items-center gap-1.5 rounded-full border border-border/70 bg-secondary/60 py-1 pl-1 pr-2 transition hover:border-primary/40"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-chart-1 to-chart-3 text-xs font-bold text-white">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </button>
              {userMenu && (
                <div className="surface absolute right-0 top-11 z-50 w-52 rounded-xl p-1.5 animate-scale-in">
                  <div className="border-b border-border/60 px-3 py-2">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
                  </div>
                  <button
                    onClick={() => { setUserMenu(false); navigate("/dashboard"); }}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                  >
                    <LayoutDashboard className="size-4" /> Dashboard
                  </button>
                  <button
                    onClick={() => { setUserMenu(false); navigate("/analytics"); }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                  >
                    <BarChart3 className="size-4" /> Analytics
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive transition hover:bg-destructive/10"
                  >
                    <LogOut className="size-4" /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-lg border border-border/70 bg-secondary/50 px-3.5 py-2 text-sm font-semibold transition hover:border-primary/40 sm:block"
            >
              Sign in
            </Link>
          )}

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border/70 text-muted-foreground lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="surface mx-4 mb-3 rounded-2xl p-3 animate-fade-up lg:hidden">
          <div className="grid gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-border/60 pt-3">
            <Link
              to="/home"
              onClick={() => setMenuOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-chart-1 to-chart-2 px-3 py-2 text-sm font-semibold text-white"
            >
              <Plus className="size-4" /> New link
            </Link>
            {user ? (
              <button
                onClick={() => { setMenuOpen(false); handleLogout(); }}
                className="rounded-lg border border-destructive/30 px-3 py-2 text-sm font-semibold text-destructive"
              >
                Log out
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-border px-3 py-2 text-sm font-semibold"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
