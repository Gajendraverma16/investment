"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, Phone, ArrowRight } from "lucide-react";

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
  fontSize: "14px",
  fontFamily: F,
  outline: "none",
  boxSizing: "border-box" as const,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: "0.18em",
  color: "rgba(248,244,237,0.45)",
  marginBottom: "8px",
  fontFamily: F,
  textTransform: "uppercase",
};

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [loading, setLoading]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); window.location.href = "/login"; }, 1000);
  };
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const fields = [
    { id: "name",            label: "Full Name",        type: "text",     Icon: User,  ph: "John Doe"        },
    { id: "email",           label: "Email",            type: "email",    Icon: Mail,  ph: "you@example.com" },
    { id: "phone",           label: "Phone",            type: "tel",      Icon: Phone, ph: "+91 XXXXX XXXXX" },
    { id: "password",        label: "Password",         type: "password", Icon: Lock,  ph: "••••••••"         },
    { id: "confirmPassword", label: "Confirm Password", type: "password", Icon: Lock,  ph: "••••••••"         },
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#0A0807", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 16px" }}>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(139,115,85,0.10) 0%, transparent 65%)" }} />

      <div style={{ width: "100%", maxWidth: "420px", position: "relative", zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "28px", textDecoration: "none" }}>
            <div style={{ width: "44px", height: "44px", background: "linear-gradient(135deg, #8B7355, #A68B68)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(139,115,85,0.30)" }}>
              <span style={{ color: "#fff", fontSize: "18px", fontWeight: 800, fontFamily: "serif" }}>D</span>
            </div>
            <span style={{ color: "#F8F4ED", fontWeight: 700, fontSize: "17px", fontFamily: F, letterSpacing: "-0.01em" }}>DNA Investment</span>
          </Link>
          <h1 className="font-serif" style={{ color: "#F8F4ED", fontSize: "28px", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "8px" }}>Create Account</h1>
          <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "14px", fontFamily: F }}>Start your investment journey</p>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(20,16,12,0.80)", border: "1px solid rgba(255,255,255,0.10)", borderTop: "1px solid rgba(255,255,255,0.18)", borderRadius: "20px", padding: "36px 32px", backdropFilter: "blur(28px)", boxShadow: "0 24px 64px rgba(0,0,0,0.50)" }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

            {fields.map(({ id, label, type, Icon, ph }) => (
              <div key={id}>
                <label htmlFor={id} style={labelStyle}>{label}</label>
                <div style={{ position: "relative" }}>
                  <Icon style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "rgba(248,244,237,0.30)" }} />
                  <input id={id} name={id} type={type} value={(formData as any)[id]} onChange={onChange}
                    required placeholder={ph} style={fieldInput} />
                </div>
              </div>
            ))}

            {/* Terms */}
            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer" }}>
              <input type="checkbox" required style={{ width: "16px", height: "16px", marginTop: "2px", accentColor: "#8B7355", flexShrink: 0 }} />
              <span style={{ color: "rgba(248,244,237,0.45)", fontSize: "13px", fontFamily: F, lineHeight: "1.6" }}>
                I agree to the{" "}
                <Link href="/terms" style={{ color: "#C9A87A", fontWeight: 600, textDecoration: "none" }}>Terms</Link>
                {" "}&amp;{" "}
                <Link href="/privacy" style={{ color: "#C9A87A", fontWeight: 600, textDecoration: "none" }}>Privacy Policy</Link>
              </span>
            </label>

            {/* Submit */}
            <button type="submit" disabled={loading}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "15px", fontWeight: 600, padding: "14px 24px", borderRadius: "12px", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, fontFamily: F, boxShadow: "0 6px 24px rgba(139,115,85,0.30)", transition: "opacity 0.2s", marginTop: "4px" }}>
              {loading ? "Creating…" : <><span>Create Account</span><ArrowRight style={{ width: "16px", height: "16px" }} /></>}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ color: "rgba(248,244,237,0.40)", fontSize: "13px", fontFamily: F }}>Already have an account? </span>
            <Link href="/login" style={{ color: "#C9A87A", fontSize: "13px", fontWeight: 600, fontFamily: F, textDecoration: "none" }}>Sign in</Link>
          </div>
        </div>

      </div>
    </main>
  );
}
