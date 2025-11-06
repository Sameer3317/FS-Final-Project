import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import jwtDecode from "jwt-decode";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please fill in both fields");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");

      // ✅ Save and decode token
      localStorage.setItem("token", data.token);
      let decoded = null;
      try {
        decoded = jwtDecode(data.token);
        alert(`✅ Logged in as ${decoded.username} (${decoded.role})`);
        console.log("Decoded Token:", decoded);
      } catch (err) {
        console.error('JWT decode failed:', err);
        // proceed without decoded info — token may still be valid server-side
      }

      // ✅ Role-based navigation
      if (decoded.role === "Admin") navigate("/admin");
      else if (decoded.role === "Moderator") navigate("/moderator");
      else navigate("/user");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container login-card card animate-in">
      <h2 className="login-title" style={{ textAlign: "center", marginBottom: 16 }}>Login</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-plain" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
