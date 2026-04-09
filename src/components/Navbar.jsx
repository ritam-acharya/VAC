
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsMobileMenuOpen(false);
    logout();
    navigate("/");
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const displayName = user?.name || user?.email || "User";

  return (
    <nav className="sticky top-0 z-40 border-b border-app bg-nav backdrop-blur">
      <div className="relative mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="inline-flex text-lg font-semibold tracking-tight text-app">
            LearnFlow AI
          </Link>

          {isAuthenticated && (
            <div className="flex min-w-0 items-center gap-2 sm:hidden">
              <div className="max-w-[9rem] truncate rounded-full border border-app bg-card px-3 py-1.5 text-sm text-app">
                {displayName}
              </div>
              <button
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-app text-app transition hover:bg-card"
              >
                <span className="text-lg leading-none">{isMobileMenuOpen ? "X" : "≡"}</span>
              </button>
            </div>
          )}

          {!isAuthenticated && (
            <div className="flex flex-wrap items-center justify-end gap-2 text-sm sm:gap-3">
              <button
                onClick={toggleTheme}
                className="rounded-full border border-app px-3 py-1.5 text-app transition hover:bg-card"
              >
                {isDark ? "Light" : "Dark"} Mode
              </button>
              <Link
                to="/login"
                className="rounded-full border border-app px-4 py-1.5 text-app transition hover:bg-card"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-accent px-4 py-1.5 font-medium text-accent-contrast transition hover:opacity-90"
              >
                Sign up
              </Link>
            </div>
          )}

          {isAuthenticated && (
            <div className="hidden items-center gap-3 text-sm sm:flex">
              <button
                onClick={toggleTheme}
                className="rounded-full border border-app px-3 py-1.5 text-app transition hover:bg-card"
              >
                {isDark ? "Light" : "Dark"} Mode
              </button>
              <Link
                to="/dashboard"
                className="rounded-full border border-app px-4 py-1.5 text-app transition hover:bg-card"
              >
                Dashboard
              </Link>
              <div className="max-w-[16rem] truncate rounded-full border border-app bg-card px-3 py-1.5 text-app">
                <span className="hidden md:inline">Logged in as </span>
                {displayName}
              </div>
              <button
                onClick={handleLogout}
                className="rounded-full bg-danger px-4 py-1.5 font-medium text-danger-contrast transition hover:opacity-90"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {isAuthenticated && isMobileMenuOpen && (
          <div className="absolute left-4 right-4 top-full z-50 mt-2 space-y-2 rounded-2xl border border-app bg-card p-3 shadow-2xl sm:hidden">
            <button
              onClick={() => {
                toggleTheme();
                closeMobileMenu();
              }}
              className="block w-full rounded-xl border border-app px-4 py-2.5 text-left text-sm text-app transition hover:bg-card"
            >
              {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </button>
            <Link
              to="/dashboard"
              onClick={closeMobileMenu}
              className="block w-full rounded-xl border border-app px-4 py-2.5 text-left text-sm text-app transition hover:bg-card"
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="block w-full rounded-xl bg-danger px-4 py-2.5 text-left text-sm font-medium text-danger-contrast transition hover:opacity-90"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
