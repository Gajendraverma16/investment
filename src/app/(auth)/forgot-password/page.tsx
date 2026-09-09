"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

const F = "var(--font-inter)";

const fieldInput: React.CSSProperties = {
  width: "100%",
  paddingLeft: "44px",
  paddingRight: "16px",
  paddingTop: "13px",
  paddingBottom: "13px",
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: "12px",
  color: "#F8F4ED",
  fontSize: "16px",   /* 16px prevents iOS zoom on focus */
  fontFamily: F,
  outline: "none",
  boxSizing: "border-box" as const,
  minHeight: "52px",
};

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <main style={{ minHeight: "100vh", background: "#0A0807", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(28px,6vw,60px) clamp(16px,4vw,24px)", paddingTop: "clamp(28px,8vw,60px)" }}>
      <div className="fixed inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(139,115,85,0.10) 0%, transparent 65%)" }} />

      <div style={{ width: "100%", maxWidth: "400px", position: "relative", zIndex: 1 }}>

        {/* Back link */}
        <Link href="/login" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "rgba(248,244,237,0.45)", fontSize: "13px", fontFamily: F, textDecoration: "none", marginBottom: "clamp(20px,4vw,32px)" }}>
          <ArrowLeft style={{ width: "14px", height: "14px" }} /> Back to Login
        </Link>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "clamp(24px,5vw,36px)" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "clamp(18px,4vw,28px)", textDecoration: "none" }}>
            <div style={{ width: "44px", height: "44px", background: "linear-gradient(135deg, #8B7355, #A68B68)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(139,115,85,0.30)" }}>
              <span style={{ color: "#fff", fontSize: "18px", fontWeight: 800, fontFamily: "serif" }}>D</span>
            </div>
            <span style={{ color: "#F8F4ED", fontWeight: 700, fontSize: "17px", fontFamily: F, letterSpacing: "-0.01em" }}>DNA Investment</span>
          </Link>
          <h1 className="font-serif" style={{ color: "#F8F4ED", fontSize: "clamp(22px,5vw,28px)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "8px" }}>
            {done ? "Check Your Email" : "Forgot Password?"}
          </h1>
          <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "14px", fontFamily: F }}>
            {done ? "We sent a reset link to your inbox." : "Enter your email and we'll send a reset link."}
          </p>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(20,16,12,0.80)", border: "1px solid rgba(255,255,255,0.10)", borderTop: "1px solid rgba(255,255,255,0.18)", borderRadius: "20px", padding: "clamp(22px,5vw,36px) clamp(18px,4vw,32px)", backdropFilter: "blur(28px)", boxShadow: "0 24px 64px rgba(0,0,0,0.50)" }}>

          {done ? (
            <div style={{ textAlign: "center", padding: "8px 0" }}>
              <div style={{ width: "56px", height: "56px", background: "rgba(90,138,90,0.15)", border: "1px solid rgba(90,138,90,0.30)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <CheckCircle style={{ width: "24px", height: "24px", color: "#7AB87A" }} />
              </div>
              <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "14px", fontFamily: F, lineHeight: "1.7", marginBottom: "24px" }}>
                Please check your inbox and follow the instructions to reset your password.
              </p>
              <Link href="/login" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(139,115,85,0.18)", border: "1px solid rgba(139,115,85,0.35)", borderRadius: "12px", padding: "12px 24px", color: "#C9A87A", fontSize: "14px", fontWeight: 600, fontFamily: F, textDecoration: "none" }}>
                <ArrowLeft style={{ width: "14px", height: "14px" }} /> Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); setDone(true); }, 1000); }}
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <label htmlFor="email" style={{ display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", color: "rgba(248,244,237,0.45)", marginBottom: "8px", fontFamily: F, textTransform: "uppercase" }}>
                  Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "rgba(248,244,237,0.30)" }} />
                  <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
                    required placeholder="you@example.com" style={fieldInput} />
                </div>
              </div>
              <button type="submit" disabled={loading}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "15px", fontWeight: 600, padding: "14px 24px", borderRadius: "12px", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, fontFamily: F, boxShadow: "0 6px 24px rgba(139,115,85,0.30)" }}>
                {loading ? "Sending…" : <><span>Send Reset Link</span><ArrowRight style={{ width: "16px", height: "16px" }} /></>}
              </button>
            </form>
          )}
        </div>

      </div>
    </main>
  );
}
