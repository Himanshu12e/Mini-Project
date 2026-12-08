import { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { Footer } from "../components.jsx";

export default function Auth() {
  const [mode, setMode] = useState("login");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register, isAuthenticated } = useStore();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate("/home");
    return null;
  }

  const handleLogin = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setSuccess("");
      setLoading(true);
      try {
        await login(loginEmail, loginPassword);
        navigate("/home");
      } catch (err) {
        setError(err.message || "Login failed");
      } finally {
        setLoading(false);
      }
    },
    [loginEmail, loginPassword, login, navigate]
  );

  const handleSignup = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setSuccess("");
      setLoading(true);
      try {
        if (signupPassword !== signupConfirm) {
          throw new Error("Passwords do not match");
        }
        await register(signupName, signupEmail, signupPassword);
        setSuccess("Account created! Redirecting to store...");
        setTimeout(() => navigate("/home"), 800);
      } catch (err) {
        setError(err.message || "Signup failed");
      } finally {
        setLoading(false);
      }
    },
    [signupName, signupEmail, signupPassword, signupConfirm, register, navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased">
      <header className="auth-header">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/home" className="auth-brand">
            <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            <span>Store</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow">
        <div className="min-h-[calc(100vh-152px)] flex items-center justify-center px-4">
          <div className="max-w-md w-full auth-card p-8 sm:p-12">
            <div className="text-center mb-8">
              <div className="text-center mb-4">
                <h2 className="auth-title mb-1">Welcome to Store</h2>
                <p className="auth-subtitle">
                  {mode === "login" ? "Sign in to continue shopping" : "Create a new account"}
                </p>
              </div>

              <div className="auth-mode-toggle">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`auth-mode-btn ${mode === "login" ? "active" : ""}`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className={`auth-mode-btn ${mode === "signup" ? "active" : ""}`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            {error && (
              <div className="error-message">{error}</div>
            )}

            {success && (
              <div className="success-message">{success}</div>
            )}

            {mode === "login" && (
              <form onSubmit={handleLogin} className="auth-form space-y-5">
                <div>
                  <label htmlFor="loginEmail" className="auth-label">Email Address</label>
                  <input
                    id="loginEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <div>
                  <label htmlFor="loginPassword" className="auth-label">Password</label>
                  <input
                    id="loginPassword"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="auth-btn"
                >
                  {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>
            )}

            {mode === "signup" && (
              <form onSubmit={handleSignup} className="auth-form space-y-5">
                <div>
                  <label htmlFor="signupName" className="auth-label">Full Name</label>
                  <input
                    id="signupName"
                    type="text"
                    autoComplete="name"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <div>
                  <label htmlFor="signupEmail" className="auth-label">Email Address</label>
                  <input
                    id="signupEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <div>
                  <label htmlFor="signupPassword" className="auth-label">Password</label>
                  <input
                    id="signupPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength="6"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <div>
                  <label htmlFor="signupConfirm" className="auth-label">Confirm Password</label>
                  <input
                    id="signupConfirm"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength="6"
                    value={signupConfirm}
                    onChange={(e) => setSignupConfirm(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="auth-btn"
                >
                  {loading ? "Creating account..." : "Create Account"}
                </button>
              </form>
            )}

            <p className="auth-toggle mt-6">
              {mode === "login"
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="auth-toggle-link"
              >
                {mode === "login" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
