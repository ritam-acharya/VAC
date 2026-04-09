
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="mx-auto mt-8 max-w-5xl">
      <div className="relative overflow-hidden rounded-3xl border border-app bg-card px-5 py-10 shadow-2xl sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-accent opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

        <div className="relative text-center">
          <p className="mb-3 inline-flex rounded-full border border-app bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted">
            Personalized AI Study Partner
          </p>
          <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-semibold leading-tight text-app sm:text-5xl">
            Learn faster with a chat assistant built for your questions.
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-muted sm:text-lg">
            Ask any concept, get clean explanations, and keep the conversation going in a modern chat workspace.
          </p>

          {!isAuthenticated && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/register"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-contrast transition hover:opacity-90"
              >
                Create free account
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-app px-6 py-3 text-sm font-semibold text-app transition hover:bg-surface"
              >
                I already have an account
              </Link>
            </div>
          )}

          {isAuthenticated && (
            <div>
              <p className="mb-4 text-sm text-muted">
                Welcome back, <span className="font-semibold text-app">{user?.name || user?.email}</span>
              </p>
              <Link
                to="/dashboard"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-contrast transition hover:opacity-90"
              >
                Go to dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
