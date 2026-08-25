"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, ArrowRight } from "lucide-react";

const F = "var(--font-inter)";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); window.location.href = "/dashboard"; }, 1000);
  };

  return (
    <main style={{ minHeight: "100vh", background: "#0A0807", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 16px" }}>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 30% 40%, rgba(139,115,85,0.10) 0%, transparent 65%)" }} />

      <div style={{ width: "100%", maxWidth: "420px", position: "relative", zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "32px", textDecoration: "none" }}>
            <div style={{ width: "44px", height: "44px", background: "linear-gradient(135deg, #8B7355, #A68B68)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(139,115,85,0.30)" }}>
              <span style={{ color: "#fff", fontSize: "18px", fontWeight: 800, fontFamily: "serif" }}>D</span>
            </div>
            <span style={{ color: "#F8F4ED", fontWeight: 700, fontSize: "17px", fontFamily: F, letterSpacing: "-0.01em" }}>DNA Investment</span>
          </Link>
          <h1 className="font-serif" style={{ color: "#F8F4ED", fontSize: "28px", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "8px" }}>Welcome Back</h1>
          <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "14px", fontFamily: F }}>Sign in to your investor account</p>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(20,16,12,0.80)", border: "1px solid rgba(255,255,255,0.10)", borderTop: "1px solid rgba(255,255,255,0.18)", borderRadius: "20px", padding: "36px 32px", backdropFilter: "blur(28px)", boxShadow: "0 24px 64px rgba(0,0,0,0.50)" }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Email */}
            <div>
              <label htmlFor="email" style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", color: "rgba(248,244,237,0.45)", marginBottom: "8px", fontFamily: F, textTransform: "uppercase" }}>Email</label>
              <div style={{ position: "relative" }}>
                <Mail style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "rgba(248,244,237,0.30)" }} />
                <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"
                  style={{ width: "100%", paddingLeft: "44px", paddingRight: "16px", paddingTop: "13px", paddingBottom: "13px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: "12px", color: "#F8F4ED", fontSize: "14px", fontFamily: F, outline: "none", boxSizing: "border-box" }} />
              </div>
            </div>

            {/* Password */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <label htmlFor="password" style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", color: "rgba(248,244,237,0.45)", fontFamily: F, textTransform: "uppercase" }}>Password</label>
                <Link href="/forgot-password" style={{ fontSize: "12px", color: "#C9A87A", fontFamily: F, fontWeight: 600, textDecoration: "none" }}>Forgot password?</Link>
              </div>
              <div style={{ position: "relative" }}>
                <Lock style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "rgba(248,244,237,0.30)" }} />
                <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                  style={{ width: "100%", paddingLeft: "44px", paddingRight: "16px", paddingTop: "13px", paddingBottom: "13px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: "12px", color: "#F8F4ED", fontSize: "14px", fontFamily: F, outline: "none", boxSizing: "border-box" }} />
              </div>
            </div>

            {/* Remember me */}
            <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
              <input type="checkbox" style={{ width: "16px", height: "16px", accentColor: "#8B7355" }} />
              <span style={{ color: "rgba(248,244,237,0.50)", fontSize: "13px", fontFamily: F }}>Remember me</span>
            </label>

            {/* Submit */}
            <button type="submit" disabled={loading}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "15px", fontWeight: 600, padding: "14px 24px", borderRadius: "12px", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, fontFamily: F, boxShadow: "0 6px 24px rgba(139,115,85,0.30)", transition: "opacity 0.2s" }}>
              {loading ? "Signing in…" : <><span>Sign In</span><ArrowRight style={{ width: "16px", height: "16px" }} /></>}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ color: "rgba(248,244,237,0.40)", fontSize: "13px", fontFamily: F }}>No account? </span>
            <Link href="/register" style={{ color: "#C9A87A", fontSize: "13px", fontWeight: 600, fontFamily: F, textDecoration: "none" }}>Create one</Link>
          </div>
        </div>

        {/* Footer note */}
        <p style={{ textAlign: "center", color: "rgba(248,244,237,0.25)", fontSize: "11px", fontFamily: F, marginTop: "20px", lineHeight: "1.6" }}>
          By signing in you agree to our{" "}
          <Link href="/terms" style={{ color: "rgba(248,244,237,0.40)", textDecoration: "underline" }}>Terms</Link> &{" "}
          <Link href="/privacy" style={{ color: "rgba(248,244,237,0.40)", textDecoration: "underline" }}>Privacy Policy</Link>
        </p>
      </div>
    </main>
  );
}
