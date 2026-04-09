
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiUrl } from "../config/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      const { data } = await axios.post(apiUrl("/api/auth/register"), form);
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create your account.");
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
        <h2 className="mb-1 text-3xl font-semibold text-app">Create account</h2>
        <p className="mb-6 text-sm text-muted">Set up your profile to start asking questions.</p>

        <input
          className="mb-3 w-full rounded-xl border border-app bg-input px-4 py-3 text-app outline-none ring-accent transition focus:ring-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="mb-3 w-full rounded-xl border border-app bg-input px-4 py-3 text-app outline-none ring-accent transition focus:ring-2"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          className="mb-3 w-full rounded-xl border border-app bg-input px-4 py-3 text-app outline-none ring-accent transition focus:ring-2"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        {error && <p className="mb-3 text-sm text-danger">{error}</p>}

        <button
          disabled={submitting}
          className="w-full rounded-xl bg-accent py-3 font-medium text-accent-contrast transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Creating account..." : "Register"}
        </button>
      </form>
    </div>
  );
}
