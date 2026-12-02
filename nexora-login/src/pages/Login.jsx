
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://nexora-modern-login-system.onrender.com/login",
        { email, password }
      );

      if (response.data.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nexora-page">
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>
      <div className="glow glow-three"></div>

      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">N</span>
          NEXORA
        </div>
        <span className="nav-text">
          Your next chapter starts here.
        </span>
      </nav>

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-tag">
            <span className="live-dot"></span>
            YOUR DIGITAL SPACE
          </div>

          <h1>
            Think beyond.
            <br />
            <span>Go beyond.</span>
          </h1>

          <p>
            A smarter space to explore your ideas,
            unlock possibilities and build your future.
          </p>

          <div className="hero-stats">
            <div>
              <h3>01</h3>
              <span>One account</span>
            </div>
            <div>
              <h3>∞</h3>
              <span>Possibilities</span>
            </div>
          </div>

          <div className="decorative-circle"></div>
        </section>

        <section className="login-card">
          <div className="card-top">
            <span className="welcome-label">WELCOME BACK</span>
            <div className="secure-icon">✦</div>
          </div>

          <h2>Sign in<span>.</span></h2>

          <p className="card-description">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email address</label>

            <div className="input-group">
              <span className="input-icon">✉</span>
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Password</label>

            <div className="input-group">
              <span className="input-icon">⌑</span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            {error && (
              <div className="error-message">
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
              <span>→</span>
            </button>
          </form>

          <div className="demo-credentials">
            <p>DEMO LOGIN CREDENTIALS</p>
            <span>Email: admin@gmail.com</span>
            <span>Password: 123456</span>
          </div>

          <div className="card-footer">
            <span className="footer-line"></span>
            <span>SECURE ACCESS</span>
            <span className="footer-line"></span>
          </div>

          <p className="copyright">
            © 2026 NEXORA. All rights reserved.
          </p>
        </section>
      </main>
    </div>
  );
}

export default Login;
