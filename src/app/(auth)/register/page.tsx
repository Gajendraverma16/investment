"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff } from "lucide-react";

const F = "var(--font-inter)";
const SERIF = "var(--font-playfair), Georgia, serif";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", password: "", confirmPassword: "",
  });
  const [showPwd, setShowPwd]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading]       = useState(false);
  const [agreed, setAgreed]         = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); window.location.href = "/login"; }, 1000);
  };
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const inputBase: React.CSSProperties = {
    width: "100%",
    paddingTop: "14px", paddingBottom: "14px",
    paddingLeft: "44px", paddingRight: "16px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "12px",
    color: "#F8F4ED",
    fontSize: "15px",          /* iOS zoom-safe */
    fontFamily: F, outline: "none",
    transition: "border-color 0.22s ease, box-shadow 0.22s ease",
    boxSizing: "border-box",
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: "10px", fontWeight: 700,
    letterSpacing: "0.18em", textTransform: "uppercase",
    color: "rgba(248,244,237,0.45)", marginBottom: "8px", fontFamily: F,
  };
  const iconStyle: React.CSSProperties = {
    position: "absolute", left: "14px", top: "50%",
    transform: "translateY(-50%)",
    width: "16px", height: "16px",
    color: "rgba(248,244,237,0.35)", pointerEvents: "none",
  };
  const focusIn  = (e: React.FocusEvent<HTMLInputElement>) => { e.currentTarget.style.borderColor = "rgba(139,115,85,0.60)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.14)"; };
  const focusOut = (e: React.FocusEvent<HTMLInputElement>) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.boxShadow = "none"; };

  const fields: { id: keyof typeof formData; label: string; type: string; Icon: React.ElementType; ph: string; autocomplete: string }[] = [
    { id: "name",            label: "Full Name",        type: "text",     Icon: User,  ph: "John Doe",         autocomplete: "name"             },
    { id: "email",           label: "Email",            type: "email",    Icon: Mail,  ph: "you@example.com",  autocomplete: "email"            },
    { id: "phone",           label: "Phone",            type: "tel",      Icon: Phone, ph: "+91 XXXXX XXXXX",  autocomplete: "tel"              },
    { id: "password",        label: "Password",         type: "password", Icon: Lock,  ph: "••••••••",          autocomplete: "new-password"     },
    { id: "confirmPassword", label: "Confirm Password", type: "password", Icon: Lock,  ph: "••••••••",          autocomplete: "new-password"     },
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0A0807",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      padding: "clamp(28px,6vw,60px) clamp(16px,4vw,20px)",
      paddingTop: "clamp(40px,10vw,80px)",
      position: "relative",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(139,115,85,0.10) 0%, transparent 65%)",
      }} />
      {/* Grid texture */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <div style={{ width: "100%", maxWidth: "420px", position: "relative", zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "clamp(24px,4.5vw,36px)" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "24px", textDecoration: "none" }}>
            <div style={{
              width: "46px", height: "46px",
              background: "linear-gradient(135deg, #8B7355, #A68B68)",
              borderRadius: "13px",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 20px rgba(139,115,85,0.30)",
              flexShrink: 0,
            }}>
              <span style={{ color: "#fff", fontSize: "18px", fontWeight: 800, fontFamily: SERIF }}>D</span>
            </div>
            <span style={{ color: "#F8F4ED", fontWeight: 700, fontSize: "17px", fontFamily: F, letterSpacing: "-0.01em" }}>
              DNA Investment
            </span>
          </Link>
          <h1 style={{ fontFamily: SERIF, color: "#F8F4ED", fontSize: "clamp(24px,3.5vw,30px)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "8px" }}>
            Create Account
          </h1>
          <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "14px", fontFamily: F }}>
            Start your investment journey
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(20,16,12,0.80)",
          border: "1px solid rgba(255,255,255,0.10)",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          borderRadius: "20px",
          padding: "clamp(28px,5vw,40px) clamp(24px,4vw,36px)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.50)",
        }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "clamp(14px,2.2vw,18px)" }}>

            {fields.map(({ id, label, type, Icon, ph, autocomplete }) => {
              const isPwd     = id === "password";
              const isConfirm = id === "confirmPassword";
              const showToggle = isPwd || isConfirm;
              const showClear  = isPwd ? showPwd : showConfirm;
              const toggleFn   = isPwd ? () => setShowPwd(v => !v) : () => setShowConfirm(v => !v);
              const resolvedType = showToggle ? (showClear ? "text" : "password") : type;

              return (
                <div key={id}>
                  <label htmlFor={id} style={labelStyle}>{label}</label>
                  <div style={{ position: "relative" }}>
                    <Icon style={iconStyle} aria-hidden="true" />
                    <input
                      id={id} name={id} type={resolvedType}
                      value={formData[id]} onChange={onChange}
                      required placeholder={ph}
                      autoComplete={autocomplete}
                      style={{ ...inputBase, paddingRight: showToggle ? "44px" : "16px" }}
                      onFocus={focusIn} onBlur={focusOut}
                    />
                    {showToggle && (
                      <button
                        type="button"
                        onClick={toggleFn}
                        aria-label={showClear ? "Hide password" : "Show password"}
                        style={{
                          position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                          background: "none", border: "none", cursor: "pointer", padding: "4px",
                          color: "rgba(248,244,237,0.35)",
                        }}
                      >
                        {showClear
                          ? <EyeOff style={{ width: "16px", height: "16px" }} />
                          : <Eye    style={{ width: "16px", height: "16px" }} />
                        }
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Terms checkbox */}
            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer" }}>
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                style={{ width: "16px", height: "16px", marginTop: "2px", accentColor: "#8B7355", flexShrink: 0, cursor: "pointer" }}
              />
              <span style={{ color: "rgba(248,244,237,0.45)", fontSize: "13px", fontFamily: F, lineHeight: "1.6" }}>
                I agree to the{" "}
                <Link href="/terms" style={{ color: "#C9A87A", fontWeight: 600, textDecoration: "none" }}>Terms</Link>
                {" "}&amp;{" "}
                <Link href="/privacy" style={{ color: "#C9A87A", fontWeight: 600, textDecoration: "none" }}>Privacy Policy</Link>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                background: "linear-gradient(135deg, #8B7355, #A68B68)",
                color: "#FFFFFF",
                fontSize: "15px", fontWeight: 700,
                padding: "15px 24px", borderRadius: "12px",
                border: "none", cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.65 : 1,
                fontFamily: F,
                boxShadow: "0 6px 24px rgba(139,115,85,0.30)",
                transition: "opacity 0.2s ease, transform 0.2s ease",
                minHeight: "52px",
                marginTop: "4px",
              }}
              onMouseEnter={e => { if (!loading) { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "scale(1.01)"; } }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = loading ? "0.65" : "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              {loading
                ? <><span style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />Creating account…</>
                : <><span>Create Account</span><ArrowRight style={{ width: "16px", height: "16px" }} /></>
              }
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ color: "rgba(248,244,237,0.40)", fontSize: "13px", fontFamily: F }}>Already have an account? </span>
            <Link href="/login" style={{ color: "#C9A87A", fontSize: "13px", fontWeight: 600, fontFamily: F, textDecoration: "none" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.75"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              Sign in →
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        ::placeholder { color: rgba(248,244,237,0.22) !important; }
      `}</style>
    </main>
  );
}
