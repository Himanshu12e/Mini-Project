import { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import Navbar from "../components.jsx";
import { Footer } from "../components.jsx";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, isAuthenticated } = useStore();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate("/");
  }

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setSuccess("");
      setLoading(true);
      try {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match");
        }
        register(name, email, password);
        setSuccess("Account created successfully! Redirecting...");
        setTimeout(() => navigate("/"), 800);
      } catch (err) {
        setError(err.message || "Signup failed");
      } finally {
        setLoading(false);
      }
    },
    [name, email, password, confirmPassword, register, navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans antialiased">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-10 shadow-sm">
            <div className="text-center mb-8">
              <a
                href="/"
                className="flex items-center justify-center gap-2 text-xl font-bold tracking-tight text-slate-900 shrink-0"
              >
                <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <span>Store</span>
              </a>
              <h2 className="mt-4 text-2xl font-bold text-slate-900">Create Account</h2>
              <p className="text-slate-600">
                Join us today and start shopping
              </p>
            </div>

            {error && (
              <div className="mb-6 p-3 rounded bg-red-50 border border-red-100 text-sm text-red-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-6 p-3 rounded bg-teal-50 border border-teal-100 text-sm text-teal-700">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-4 pr-4 py-2 text-sm bg-slate-100 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-700 focus:border-teal-700 transition"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-700 focus:border-teal-700 transition"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength="6"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 text-sm bg-slate-100 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-700 focus:border-teal-700 transition"
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength="6"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 text-sm bg-slate-100 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-teal-700 focus:border-teal-700 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-700 hover:bg-teal-800 disabled:bg-teal-400 text-white font-medium py-2.5 px-4 rounded-md shadow-sm transition"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-teal-700 hover:text-teal-800 transition"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
