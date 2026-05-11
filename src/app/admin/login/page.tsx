"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Eye, EyeOff, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isSupabaseConfigured = () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    return url && !url.includes("your-project");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      setLoading(false);
      return;
    }

    if (isSupabaseConfigured()) {
      // Real Supabase auth
      try {
        const { createClient } = await import("@/lib/supabase/client");
        const supabase = createClient();
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) {
          setError(authError.message);
          setLoading(false);
          return;
        }
        router.push("/admin/dashboard");
        router.refresh();
      } catch {
        setError("Authentication service unavailable");
        setLoading(false);
      }
    } else {
      // Demo mode
      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 600);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/3 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent/20">
            <Shield size={32} className="text-bg-primary" />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-wider text-text-primary">
            SPARTANS
          </h1>
          <p className="text-text-muted text-sm mt-1">Admin Dashboard</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="rounded-2xl glass p-8 space-y-5"
        >
          <div>
            <label htmlFor="login-email" className="text-text-secondary text-sm block mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-bg-card border border-white/10 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50 transition-colors"
              placeholder="admin@spartansgym.com"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="text-text-secondary text-sm block mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 pr-12 rounded-xl bg-bg-card border border-white/10 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-danger text-sm bg-danger/10 px-4 py-2 rounded-lg"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-bold rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
            ) : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}
          </button>

          {!isSupabaseConfigured() && (
            <div className="text-center space-y-1">
              <p className="text-text-muted text-xs">
                🔓 Demo Mode — Enter any credentials to explore
              </p>
              <p className="text-accent/50 text-[10px]">
                Set NEXT_PUBLIC_SUPABASE_URL to enable real auth
              </p>
            </div>
          )}
        </form>
      </motion.div>
    </div>
  );
}
