"use client";
import React, { useState } from "react";
import { useApp } from "@/lib/context";
import { apiFetch } from "@/lib/api";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Bot, User } from "lucide-react";

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { refresh, user } = useApp();

  // If user is already logged in, this component shouldn't render
  // But just in case, redirect logic is handled in page.tsx
  if (user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const body = isLogin 
        ? { email, password } 
        : { email, password, name };
      
      console.log(`[AUTH] Submitting to ${endpoint}`, body);
      
      const response = await apiFetch(endpoint, { 
        method: "POST", 
        body: JSON.stringify(body) 
      });
      
      console.log("[AUTH] Success, refreshing user state...");
      
      // Refresh will fetch /api/auth/me and update the context
      // This will cause page.tsx to re-render and show the dashboard
      await refresh();
      
      console.log("[AUTH] Refresh complete");
    } catch (err: any) {
      console.error("[AUTH] Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 brand-gradient rounded-2xl flex items-center justify-center shadow-lg mb-4">
            <Bot size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-ink">Welcome to Gridbot</h1>
          <p className="text-sm text-ink-muted mt-1">
            {isLogin ? "Sign in to your account" : "Create a new account"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-3xl border border-line shadow-sm space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input 
                  type="text" 
                  required 
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-surface-2 border border-line rounded-xl text-ink focus:ring-2 focus:ring-brand focus:border-transparent outline-none" 
                  placeholder="John Doe" 
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input 
                type="email" 
                required 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface-2 border border-line rounded-xl text-ink focus:ring-2 focus:ring-brand focus:border-transparent outline-none" 
                placeholder="you@example.com" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input 
                type={showPass ? "text" : "password"} 
                required 
                minLength={8} 
                value={password} 
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-surface-2 border border-line rounded-xl text-ink focus:ring-2 focus:ring-brand focus:border-transparent outline-none" 
                placeholder="••••••••" 
              />
              <button 
                type="button" 
                onClick={() => setShowPass(!showPass)} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-xs text-danger bg-red-50 p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full brand-gradient text-brand-contrast font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 transition-opacity"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-brand-contrast border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                {isLogin ? "Sign In" : "Create Account"}
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-ink-muted mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button 
            type="button" 
            onClick={() => { setIsLogin(!isLogin); setError(""); }} 
            className="ml-1 font-semibold text-brand hover:underline"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}