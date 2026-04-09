
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiUrl } from "../config/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const { data } = await axios.post(apiUrl("/api/auth/login"), {
        email,
        password
      });

      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-md">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-app bg-card p-8 shadow-xl"
      >
        <h2 className="mb-1 text-3xl font-semibold text-app">Welcome back</h2>
        <p className="mb-6 text-sm text-muted">Login to continue your learning chats.</p>

        <input
          className="mb-3 w-full rounded-xl border border-app bg-input px-4 py-3 text-app outline-none ring-accent transition focus:ring-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="mb-3 w-full rounded-xl border border-app bg-input px-4 py-3 text-app outline-none ring-accent transition focus:ring-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="mb-3 text-sm text-danger">{error}</p>}

        <button
          disabled={submitting}
          className="w-full rounded-xl bg-accent py-3 font-medium text-accent-contrast transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
