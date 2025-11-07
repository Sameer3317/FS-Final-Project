import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Register() {
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirm: "",
    fullName: "",
    email: "",
    department: "",
    phone: "",
    uid: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.password) {
      setError("Username and password are required");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
          // role intentionally not exposed here; defaults to "User" on server
          fullName: form.fullName || undefined,
          email: form.email || undefined,
          department: form.department || undefined,
          phone: form.phone || undefined,
          uid: form.uid || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `Error ${res.status}`);

      alert("Registration successful. You can now log in.");
      navigate("/");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container login-card card animate-in">
      <h2 className="login-title" style={{ textAlign: "center", marginBottom: 8 }}>
        Create Account
      </h2>

      <form onSubmit={onSubmit} className="login-form">
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={form.username}
            onChange={(e) => update("username", e.target.value)}
            placeholder="Choose a username"
            autoComplete="username"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            placeholder="••••••••"
            autoComplete="new-password"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="confirm">Confirm Password</label>
          <input
            id="confirm"
            type="password"
            value={form.confirm}
            onChange={(e) => update("confirm", e.target.value)}
            placeholder="••••••••"
            autoComplete="new-password"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Your full name"
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="field">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            type="text"
            value={form.department}
            onChange={(e) => update("department", e.target.value)}
            placeholder="e.g. CSE"
          />
        </div>

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="Optional"
          />
        </div>

        <div className="field">
          <label htmlFor="uid">UID (optional)</label>
          <input
            id="uid"
            type="text"
            value={form.uid}
            onChange={(e) => update("uid", e.target.value)}
            placeholder="Leave empty to auto-generate"
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-plain" type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create account"}
        </button>
      </form>

      <div style={{ marginTop: 12, textAlign: "center" }}>
        <a href="/" style={{ color: "var(--primary)" }}>Back to login</a>
      </div>
    </div>
  );
}
