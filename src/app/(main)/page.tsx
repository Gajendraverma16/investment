"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle,
  Shield,
  Lock,
  FileText,
  Eye,
  TrendingUp,
  Users,
  Cpu,
  MapPin,
} from "lucide-react";
import { properties } from "@/data/properties";

/* ─────────────────────────────────────────────────
   Fade-in hook — respects prefers-reduced-motion
───────────────────────────────────────────────── */
function useFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = `opacity 0.80s ease ${delay}ms, transform 0.80s ease ${delay}ms`;
    const t = setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 60);
    return () => clearTimeout(t);
  }, [delay]);
  return ref;
}

export default function Home() {
  const fade0 = useFadeIn(80);
  const fade1 = useFadeIn(220);
  const fade2 = useFadeIn(380);
  const fade3 = useFadeIn(520);
  const fade4 = useFadeIn(660);

  return (
    <div style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }} className="min-h-screen">

      {/* ══════════════════════════════════════════
          01 · HERO — NO-IMAGE EDITORIAL
      ══════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        aria-label="Hero"
        style={{ minHeight: "clamp(600px, 92vh, 1000px)", display: "flex", flexDirection: "column" }}
      >
        {/* ── Base: warm stone ivory ── */}
        <div className="absolute inset-0" style={{ background: "#F2EDE4" }} />

        {/* ── Champagne-gold radial glow — upper left ── */}
        <div className="absolute pointer-events-none" style={{
          top: "-10%", left: "-5%",
          width: "70vw", height: "70vw",
          maxWidth: "900px", maxHeight: "900px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,100,0.13) 0%, rgba(201,168,100,0.06) 35%, transparent 68%)",
        }} />

        {/* ── Soft glow — lower right ── */}
        <div className="absolute pointer-events-none" style={{
          bottom: "0", right: "0",
          width: "55vw", height: "55vw",
          maxWidth: "720px", maxHeight: "720px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(180,155,110,0.09) 0%, transparent 65%)",
        }} />

        {/* ── Architectural SVG geometry — right side ── */}
        <svg
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: 0, right: 0, bottom: 0, width: "52%", height: "100%" }}
          viewBox="0 0 600 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Vertical rhythm lines */}
          <line x1="80"  y1="0" x2="80"  y2="900" stroke="rgba(160,130,80,0.07)" strokeWidth="1"/>
          <line x1="200" y1="0" x2="200" y2="900" stroke="rgba(160,130,80,0.06)" strokeWidth="1"/>
          <line x1="340" y1="0" x2="340" y2="900" stroke="rgba(160,130,80,0.05)" strokeWidth="1"/>
          <line x1="480" y1="0" x2="480" y2="900" stroke="rgba(160,130,80,0.04)" strokeWidth="1"/>
          {/* Horizontal rhythm lines */}
          <line x1="0" y1="140" x2="600" y2="140" stroke="rgba(160,130,80,0.06)" strokeWidth="1"/>
          <line x1="0" y1="320" x2="600" y2="320" stroke="rgba(160,130,80,0.05)" strokeWidth="1"/>
          <line x1="0" y1="520" x2="600" y2="520" stroke="rgba(160,130,80,0.05)" strokeWidth="1"/>
          <line x1="0" y1="720" x2="600" y2="720" stroke="rgba(160,130,80,0.04)" strokeWidth="1"/>
          {/* Building elevation outline — tower */}
          <rect x="220" y="120" width="140" height="580" stroke="rgba(160,130,80,0.08)" strokeWidth="1" fill="none"/>
          <rect x="240" y="100" width="100" height="600" stroke="rgba(160,130,80,0.06)" strokeWidth="1" fill="none"/>
          {/* Floor plate lines inside tower */}
          {[160,200,240,280,320,360,400,440,480,520,560,600,640].map((y, i) => (
            <line key={i} x1="220" y1={y} x2="360" y2={y} stroke="rgba(160,130,80,0.05)" strokeWidth="0.75"/>
          ))}
          {/* Window grid */}
          {[0,1,2,3].map(col => [0,1,2,3,4,5,6,7,8,9,10,11,12].map((row, i) => (
            <rect
              key={`w-${col}-${i}`}
              x={228 + col * 32}
              y={168 + row * 36}
              width="22"
              height="26"
              stroke="rgba(160,130,80,0.07)"
              strokeWidth="0.75"
              fill="none"
            />
          )))}
          {/* Corner marks */}
          <path d="M220 120 l0 -16 l16 0" stroke="rgba(160,130,80,0.14)" strokeWidth="1" fill="none"/>
          <path d="M360 120 l0 -16 l-16 0" stroke="rgba(160,130,80,0.14)" strokeWidth="1" fill="none"/>
          <path d="M220 700 l0 16 l16 0" stroke="rgba(160,130,80,0.14)" strokeWidth="1" fill="none"/>
          <path d="M360 700 l0 16 l-16 0" stroke="rgba(160,130,80,0.14)" strokeWidth="1" fill="none"/>
          {/* Cross-hair fine marks */}
          <line x1="290" y1="108" x2="290" y2="116" stroke="rgba(160,130,80,0.16)" strokeWidth="1"/>
          <line x1="286" y1="112" x2="294" y2="112" stroke="rgba(160,130,80,0.16)" strokeWidth="1"/>
        </svg>

        {/* ── Left-side single vertical rule ── */}
        <div className="absolute pointer-events-none hidden lg:block" style={{
          top: "15%", bottom: "15%", left: "calc(50% - 380px)",
          width: "1px",
          background: "linear-gradient(to bottom, transparent, rgba(160,130,80,0.12) 25%, rgba(160,130,80,0.12) 75%, transparent)",
        }} />

        {/* ── Top subtle hairline ── */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{
          height: "1px",
          background: "linear-gradient(to right, transparent, rgba(160,130,80,0.12) 20%, rgba(160,130,80,0.12) 80%, transparent)",
        }} />

        {/* ── Bottom fade to page bg ── */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{
          height: "180px",
          background: "linear-gradient(to top, #F8F4ED, transparent)",
        }} />

        {/* ── CONTENT ── */}
        <div
          className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-16"
          style={{ paddingTop: "clamp(88px, 14vh, 130px)", paddingBottom: "clamp(48px,6vw,80px)" }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-10">

            {/* ── LEFT: Copy ── */}
            <div className="flex-1 order-1 lg:order-1" style={{ maxWidth: "600px" }}>

              {/* Eyebrow */}
              <div ref={fade0} className="flex items-center gap-2 sm:gap-3 ">
                <span style={{
                  width: "24px", height: "1px",
                  background: "rgba(154,114,40,0.45)",
                  display: "inline-block", flexShrink: 0,
                }} />
                <span style={{
                  color: "#9A7228",
                  fontSize: "clamp(8px, 0.8vw, 9.5px)",
                  letterSpacing: "0.3em",
                  fontWeight: 700,
                  fontFamily: "var(--font-inter)",
                }} className="uppercase">
                  
                </span>
              </div>

              {/* Headline */}
              <div ref={fade1} style={{ marginBottom: "clamp(16px,2vw,24px)" }}>
                <h1 className="font-serif" style={{
                  fontSize: "clamp(32px, 6vw, 88px)",
                  lineHeight: "1.05",
                  letterSpacing: "-0.03em",
                  color: "#1C1812",
                  fontWeight: 300,
                }}>
                  Invest Your Money in Real Assets{" "}
                  <span style={{ display: "block", fontWeight: 600 }}>
                    <em style={{ fontStyle: "italic", color: "#9A7228" }}>
                      Get Sure Return.
                    </em>
                  </span>
                </h1>
              </div>

              {/* Body */}
              <div ref={fade2}>
                <p style={{
                  fontSize: "clamp(14px, 1.2vw, 17px)",
                  color: "#6E6050",
                  lineHeight: "1.7",
                  maxWidth: "100%",
                  marginBottom: "clamp(24px,3vw,40px)",
                  letterSpacing: "0.005em",
                  fontFamily: "var(--font-inter)",
                }}>
                  Structured real-estate investment opportunities designed
                  around clarity, transparency and long-term value.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link
                    href="/investment-plans"
                    className="inline-flex items-center justify-center gap-2.5 font-semibold rounded-full transition-all duration-300 group"
                    style={{
                      background: "#1C1812",
                      color: "#F2EDE4",
                      fontSize: "14px",
                      padding: "16px 28px",
                      letterSpacing: "0.01em",
                      fontWeight: 600,
                      boxShadow: "0 4px 20px rgba(28,24,18,0.18)",
                      minHeight: "52px",
                    }}
                  >
                    Explore Investment Plans
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/calculator"
                    className="inline-flex items-center justify-center gap-2.5 font-medium rounded-full border transition-all duration-300 hover:border-[#9A7228] hover:text-[#9A7228]"
                    style={{
                      borderColor: "rgba(28,24,18,0.22)",
                      color: "#3A3020",
                      fontSize: "14px",
                      padding: "16px 28px",
                      letterSpacing: "0.01em",
                      background: "transparent",
                      minHeight: "52px",
                    }}
                  >
                    Calculate Your Investment
                  </Link>
                </div>
              </div>

              {/* Bottom metrics strip */}
              <div ref={fade3} style={{
                display: "flex",
                alignItems: "center",
                gap: "0",
                marginTop: "clamp(24px,4vw,48px)",
                paddingTop: "clamp(16px,2vw,28px)",
                borderTop: "1px solid rgba(160,130,80,0.15)",
                flexWrap: "wrap",
                rowGap: "8px",
              }}>
                {[
                  "Structured Plans",
                  "Real Estate Opportunities",
                  "Digital Investor Experience",
                ].map((label, i) => (
                  <div key={label} className="flex items-center gap-2 sm:gap-4">
                    {i > 0 && (
                      <span style={{
                        width: "3px", height: "3px",
                        borderRadius: "50%",
                        background: "rgba(154,114,40,0.35)",
                        display: "inline-block",
                        marginRight: "2px sm:mr-4",
                      }} />
                    )}
                    <span style={{
                      color: "#8A7860",
                      fontSize: "clamp(8px, 0.9vw, 9px)",
                      letterSpacing: "0.25em",
                      fontWeight: 700,
                      fontFamily: "var(--font-inter)",
                    }} className="uppercase">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Investment data panel ── */}
            <div ref={fade4} className="shrink-0 order-2 lg:order-2 w-full lg:w-auto" style={{ maxWidth: "min(340px, 100%)", marginLeft: "auto", marginRight: "auto" }}>
              <div style={{
                background: "#FDFAF5",
                border: "1px solid rgba(160,130,80,0.18)",
                borderTop: "1px solid rgba(160,130,80,0.32)",
                borderRadius: "4px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(28,24,18,0.10), 0 4px 16px rgba(28,24,18,0.06)",
              }}>

                {/* Panel header bar */}
                <div style={{
                  padding: "14px 22px",
                  borderBottom: "1px solid rgba(160,130,80,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#FAF7F0",
                }}>
                  <span style={{
                    color: "#9A7228",
                    fontSize: "8.5px",
                    letterSpacing: "0.34em",
                    fontWeight: 700,
                    fontFamily: "var(--font-inter)",
                  }} className="uppercase">
                    Investment
                  </span>
                  <span style={{
                    width: "6px", height: "6px",
                    borderRadius: "50%",
                    background: "#9A7228",
                    opacity: 0.5,
                    display: "inline-block",
                  }} />
                </div>

                {/* Return rate — hero number */}
                <div style={{
                  padding: "20px 18px 18px",
                  borderBottom: "1px solid rgba(160,130,80,0.10)",
                }}>
                  <p style={{
                    color: "#B0A090",
                    fontSize: "clamp(8px, 0.9vw, 9px)",
                    letterSpacing: "0.2em",
                    fontWeight: 600,
                    fontFamily: "var(--font-inter)",
                    marginBottom: "6px",
                  }} className="uppercase">
                    Target Return
                  </p>
                  <p className="font-serif" style={{
                    fontSize: "clamp(48px, 10vw, 72px)",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    fontWeight: 700,
                    color: "#9A7228",
                    marginBottom: "2px",
                  }}>
                    20%
                  </p>
                  <p style={{
                    color: "#B0A090",
                    fontSize: "clamp(10px, 1.1vw, 11px)",
                    fontFamily: "var(--font-inter)",
                    letterSpacing: "0.02em",
                  }}>
                    per annum · structured plan*
                  </p>
                </div>

                {/* Investment vs value */}
                <div style={{ padding: "16px 18px", borderBottom: "1px solid rgba(160,130,80,0.10)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                      <div>
                        <p style={{
                          color: "#B0A090",
                          fontSize: "clamp(7px, 0.85vw, 8.5px)",
                          letterSpacing: "0.18em",
                          fontFamily: "var(--font-inter)",
                          fontWeight: 600,
                          marginBottom: "4px",
                        }} className="uppercase">
                          Total Investment
                        </p>
                        <p className="font-serif" style={{
                          fontSize: "clamp(18px, 3.5vw, 22px)",
                          fontWeight: 600,
                          color: "#1C1812",
                          letterSpacing: "-0.02em",
                          lineHeight: 1,
                        }}>
                          ₹12,00,000
                        </p>
                      </div>
                      <ArrowRight style={{ width: "12px", height: "12px", color: "rgba(154,114,40,0.30)", flexShrink: 0 }} />
                      <div className="text-right">
                        <p style={{
                          color: "#B0A090",
                          fontSize: "clamp(7px, 0.85vw, 8.5px)",
                          letterSpacing: "0.18em",
                          fontFamily: "var(--font-inter)",
                          fontWeight: 600,
                          marginBottom: "4px",
                        }} className="uppercase">
                          Illustrative Value
                        </p>
                        <p className="font-serif" style={{
                          fontSize: "clamp(18px, 3.5vw, 22px)",
                          fontWeight: 700,
                          color: "#9A7228",
                          letterSpacing: "-0.02em",
                          lineHeight: 1,
                        }}>
                          ₹14,40,000
                        </p>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div style={{ position: "relative", height: "2px", background: "rgba(160,130,80,0.12)", borderRadius: "999px", overflow: "hidden" }}>
                      <div style={{
                        position: "absolute", left: 0, top: 0, bottom: 0,
                        width: "83%",
                        background: "linear-gradient(to right, rgba(154,114,40,0.40), #9A7228)",
                        borderRadius: "999px",
                      }} />
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#C0B0A0", fontSize: "10px", fontFamily: "var(--font-inter)" }}></span>
                      <span style={{ color: "#9A7228", fontSize: "10px", fontFamily: "var(--font-inter)", fontWeight: 600 }}></span>
                    </div>
                  </div>
                </div>

                {/* Details rows */}
                <div style={{ padding: "14px 18px" }}>
                  {[
                    { label: "Duration",     value: "12 months"  },
                    { label: "Min. Entry",   value: "1 Lakh"    },
                    { label: "Asset Class",  value: "Real Estate" },
                  ].map((row, i, arr) => (
                    <div key={row.label} style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: i < arr.length - 1 ? "1px solid rgba(160,130,80,0.08)" : "none",
                    }}>
                      <span style={{ color: "#B0A090", fontSize: "clamp(10px, 1.1vw, 11px)", fontFamily: "var(--font-inter)" }}>{row.label}</span>
                      <span style={{ color: "#3A3020", fontSize: "clamp(11px, 1.2vw, 12px)", fontWeight: 600, fontFamily: "var(--font-inter)" }}>{row.value}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div style={{ padding: "0 18px 18px" }}>
                  <Link
                    href="/investment-plans"
                    className="flex items-center justify-between w-full transition-all duration-200 group"
                    style={{
                      background: "#1C1812",
                      borderRadius: "3px",
                      padding: "clamp(12px, 1.5vw, 14px) clamp(16px, 2.5vw, 18px)",
                      color: "#F2EDE4",
                      fontSize: "clamp(11px, 1.1vw, 12px)",
                      fontWeight: 600,
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.04em",
                      minHeight: "48px",
                    }}
                  >
                    <span>View All Plans</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <p style={{
                    color: "#C0B0A0",
                    fontSize: "clamp(8px, 0.9vw, 9px)",
                    fontFamily: "var(--font-inter)",
                    letterSpacing: "0.02em",
                    marginTop: "10px",
                    lineHeight: "1.5",
                  }}>
                    *Illustrative only. Past returns are not a guarantee of future performance.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          03 · INVESTMENT PLANS
      ══════════════════════════════════════════ */}
      <section style={{ background: "#F8F4ED" }} className="relative z-10">
        <div
          className="max-w-7xl mx-auto px-6 lg:px-16"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          {/* Section header */}
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between"
            style={{ marginBottom: "clamp(56px, 7vw, 88px)" }}
          >
            <div>
              <p
                style={{
                  color: "#8B7355",
                  fontSize: "10px",
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                  marginBottom: "18px",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Investment Models
              </p>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(38px, 5.5vw, 68px)",
                  color: "#1A1A1A",
                  letterSpacing: "-0.04em",
                  lineHeight: "1.0",
                  fontWeight: 700,
                }}
              >
                Choose your way
                <br />
                to invest.
              </h2>
            </div>
            <Link
              href="/investment-plans"
              className="inline-flex items-center gap-2 mt-8 md:mt-0 transition-all duration-200 hover:opacity-70"
              style={{
                color: "#8B7355",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.04em",
                fontFamily: "var(--font-inter)",
              }}
            >
              View all plans <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Plans grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

            {/* Featured: Direct Cash */}
            <Link
              href="/investment-plans"
              className="group lg:col-span-2 flex flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
              style={{
                background: "#141210",
                boxShadow: "0 16px 64px rgba(14,12,10,0.32)",
              }}
            >
              <div style={{ padding: "clamp(28px,5vw,44px) clamp(24px,4vw,40px) 0" }}>
                <div
                  className="flex items-start justify-between"
                  style={{ marginBottom: "clamp(24px,3vw,36px)" }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "9px",
                      fontWeight: 700,
                      color: "rgba(201,168,100,0.50)",
                      letterSpacing: "0.30em",
                    }}
                    className="uppercase"
                  >
                    Plan 01
                  </p>
                  <span
                    style={{
                      background: "rgba(201,168,100,0.12)",
                      color: "#C9A87A",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      padding: "4px 12px",
                      borderRadius: "999px",
                      fontFamily: "var(--font-inter)",
                      border: "1px solid rgba(201,168,100,0.22)",
                    }}
                    className="uppercase"
                  >
                    Most Popular
                  </span>
                </div>

                <h3
                  className="font-serif"
                  style={{
                    fontSize: "clamp(24px, 3.2vw, 38px)",
                    color: "#F5EDD8",
                    lineHeight: "1.05",
                    letterSpacing: "-0.03em",
                    fontWeight: 700,
                    marginBottom: "14px",
                  }}
                >
                  Direct Cash
                  <br />
                  Investment
                </h3>
                <p
                  style={{
                    color: "rgba(245,237,216,0.50)",
                    fontSize: "clamp(13px,1.2vw,15px)",
                    lineHeight: "1.80",
                    fontFamily: "var(--font-inter)",
                    marginBottom: "clamp(24px,3vw,40px)",
                  }}
                >
                  Monthly payments with structured returns. The most
                  straightforward path to earning 20% p.a.
                </p>

                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    paddingTop: "clamp(16px,2vw,28px)",
                    display: "flex",
                    gap: "clamp(16px,3vw,36px)",
                    marginBottom: "clamp(20px,2.5vw,36px)",
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    { lbl: "Minimum", val: "₹1 Lakh",    hi: false },
                    { lbl: "Min Duration", val: "12 mo.", hi: false },
                    { lbl: "Returns",  val: "20% p.a.",  hi: true  },
                  ].map(({ lbl, val, hi }) => (
                    <div key={lbl}>
                      <p
                        style={{
                          color: "rgba(245,237,216,0.35)",
                          fontSize: "10px",
                          letterSpacing: "0.10em",
                          marginBottom: "7px",
                          fontFamily: "var(--font-inter)",
                        }}
                        className="uppercase"
                      >
                        {lbl}
                      </p>
                      <p
                        style={{
                          color: hi ? "#C9A87A" : "#F5EDD8",
                          fontSize: "clamp(14px,1.5vw,17px)",
                          fontWeight: hi ? 700 : 600,
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-auto flex items-center justify-between"
                style={{
                  padding: "clamp(14px,1.8vw,20px) clamp(24px,4vw,40px)",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <span
                  style={{
                    color: "#8B7355",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.24em",
                    fontFamily: "var(--font-inter)",
                  }}
                  className="uppercase"
                >
                  Explore Plan
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                  style={{ color: "#8B7355" }}
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Other 3 plans */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              {[
                {
                  num: "02",
                  name: "EMI Investment",
                  desc: "Flexible monthly contributions with configurable terms.",
                  min: "1L",
                  dur: "12 months",
                },
                {
                  num: "03",
                  name: "50/50 Partnership",
                  desc: "Equal partnership structure with shared project returns.",
                  min: "1L",
                  dur: "Project-based",
                },
                {
                  num: "04",
                  name: "Profile Investment",
                  desc: "A customised plan designed around your investor profile.",
                  min: "1L",
                  dur: "12 Months",
                },
              ].map((p) => (
                <Link
                  key={p.num}
                  href="/investment-plans"
                  className="group flex items-center justify-between rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #EAE4DA",
                    padding: "clamp(18px,2.5vw,28px) clamp(16px,2.5vw,32px)",
                    flex: 1,
                    minHeight: "88px",
                  }}
                >
                  <div className="flex items-center gap-4 sm:gap-7 flex-1 min-w-0">
                    <p
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "rgba(139,115,85,0.50)",
                        letterSpacing: "0.22em",
                        minWidth: "28px",
                        flexShrink: 0,
                      }}
                      className="uppercase"
                    >
                      {p.num}
                    </p>
                    <div className="min-w-0">
                      <h3
                        className="font-serif"
                        style={{
                          fontSize: "clamp(15px, 1.6vw, 21px)",
                          color: "#1A1A1A",
                          letterSpacing: "-0.02em",
                          fontWeight: 700,
                          marginBottom: "4px",
                        }}
                      >
                        {p.name}
                      </h3>
                      <p
                        style={{
                          color: "#8B8B8B",
                          fontSize: "clamp(11px,1.1vw,13px)",
                          lineHeight: "1.6",
                          fontFamily: "var(--font-inter)",
                        }}
                        className="hidden sm:block"
                      >
                        {p.desc}
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-6 lg:gap-10 ml-4 shrink-0">
                    <div className="text-right">
                      <p
                        style={{
                          color: "#B0A898",
                          fontSize: "10px",
                          letterSpacing: "0.08em",
                          fontFamily: "var(--font-inter)",
                          marginBottom: "3px",
                        }}
                        className="uppercase"
                      >
                        Min
                      </p>
                      <p
                        style={{
                          color: "#2A2A2A",
                          fontSize: "13px",
                          fontWeight: 600,
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {p.min}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        style={{
                          color: "#B0A898",
                          fontSize: "10px",
                          letterSpacing: "0.08em",
                          fontFamily: "var(--font-inter)",
                          marginBottom: "3px",
                        }}
                        className="uppercase"
                      >
                        Duration
                      </p>
                      <p
                        style={{
                          color: "#2A2A2A",
                          fontSize: "13px",
                          fontWeight: 600,
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {p.dur}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 ml-3 sm:ml-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "#C0B08A" }}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          04 · CALCULATOR
      ══════════════════════════════════════════ */}
      <section
        style={{ background: "#0C0A08" }}
        className="relative z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 68% 50%, rgba(139,115,85,0.08) 0%, transparent 70%)",
          }}
        />

        <div
          className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">

            {/* LEFT */}
            <div>
              <p
                style={{
                  color: "#8B7355",
                  fontSize: "10px",
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                  marginBottom: "18px",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Investment Calculator
              </p>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(36px, 5vw, 62px)",
                  color: "#F5EDD8",
                  letterSpacing: "-0.04em",
                  lineHeight: "1.0",
                  fontWeight: 700,
                  marginBottom: "24px",
                }}
              >
                Know exactly what
                <br />
                your money can do.
              </h2>
              <p
                style={{
                  color: "rgba(245,237,216,0.50)",
                  fontSize: "16px",
                  lineHeight: "1.85",
                  maxWidth: "400px",
                  marginBottom: "40px",
                  fontFamily: "var(--font-inter)",
                }}
              >
                Get a full breakdown before you commit. Every figure is
                transparent — no hidden fees, no surprises.
              </p>

              <ul
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "13px",
                  marginBottom: "44px",
                }}
              >
                {[
                  "Live projections as you type",
                  "Month-by-month return schedule",
                  "Compare all 4 investment plans",
                  "All fees disclosed upfront",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-4"
                    style={{
                      color: "rgba(245,237,216,0.65)",
                      fontSize: "14px",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    <span
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        background: "#C9A864",
                        flexShrink: 0,
                        opacity: 0.7,
                      }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/calculator"
                className="inline-flex items-center gap-3 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: "rgba(245,237,216,0.08)",
                  border: "1px solid rgba(245,237,216,0.16)",
                  color: "#F5EDD8",
                  fontSize: "14px",
                  padding: "13px 30px",
                  letterSpacing: "0.01em",
                }}
              >
                Open Calculator <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* RIGHT — Result card */}
            <div
              style={{
                background: "#181410",
                border: "1px solid rgba(255,255,255,0.07)",
                borderTop: "1px solid rgba(255,255,255,0.11)",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 32px 96px rgba(0,0,0,0.55)",
              }}
            >
              {/* Card header */}
              <div
                style={{
                  padding: "22px 32px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "#5A8A5A",
                      display: "block",
                    }}
                  />
                  <span
                    style={{
                      color: "rgba(245,237,216,0.50)",
                      fontSize: "12px",
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    Direct Cash · 12 Months
                  </span>
                </div>
                <span
                  style={{
                    background: "rgba(61,90,61,0.18)",
                    color: "#7AB87A",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    padding: "4px 11px",
                    borderRadius: "999px",
                    fontFamily: "var(--font-inter)",
                    border: "1px solid rgba(61,90,61,0.30)",
                  }}
                  className="uppercase"
                >
                  +20% p.a.
                </span>
              </div>

              {/* The number */}
              <div
                style={{
                  padding: "44px 32px 36px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p
                  style={{
                    color: "rgba(201,168,122,0.55)",
                    fontSize: "9px",
                    letterSpacing: "0.30em",
                    fontWeight: 700,
                    fontFamily: "var(--font-inter)",
                    marginBottom: "14px",
                  }}
                  className="uppercase"
                >
                  Maturity Value
                </p>
                <p
                  className="font-serif"
                  style={{
                    fontSize: "clamp(56px, 8vw, 80px)",
                    color: "#F5EDD8",
                    lineHeight: "1",
                    letterSpacing: "-0.05em",
                    fontWeight: 700,
                    marginBottom: "14px",
                  }}
                >
                  ₹14,40,000
                </p>
                <p
                  style={{
                    color: "#7AB87A",
                    fontSize: "14px",
                    fontFamily: "var(--font-inter)",
                    fontWeight: 600,
                  }}
                >
                  +₹2,40,000 earned on ₹12L invested
                </p>

                {/* Progress bar */}
                <div
                  style={{
                    marginTop: "28px",
                    height: "3px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,0.07)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: "83%",
                      borderRadius: "999px",
                      background: "linear-gradient(to right, #2D4A2D, #7AB87A)",
                    }}
                  />
                </div>
                <div className="flex justify-between" style={{ marginTop: "9px" }}>
                  <span
                    style={{
                      color: "rgba(245,237,216,0.28)",
                      fontSize: "10px",
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Principal · 83%
                  </span>
                  <span
                    style={{
                      color: "#7AB87A",
                      fontSize: "10px",
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.04em",
                      fontWeight: 600,
                    }}
                  >
                    Returns · 17%
                  </span>
                </div>
              </div>

              {/* Breakdown */}
              <div style={{ padding: "24px 32px 32px" }}>
                {[
                  { l: "Investment Amount", v: "₹12,00,000", hi: false },
                  { l: "Duration",          v: "12 Months",   hi: false },
                  { l: "Return Rate",       v: "20% p.a.",    hi: false },
                  { l: "Returns Earned",    v: "₹2,40,000",   hi: true  },
                ].map((r, i) => (
                  <div
                    key={r.l}
                    className="flex items-center justify-between"
                    style={{
                      padding: "12px 0",
                      borderBottom:
                        i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    }}
                  >
                    <span
                      style={{
                        color: "rgba(245,237,216,0.38)",
                        fontSize: "13px",
                        fontFamily: "var(--font-inter)",
                      }}
                    >
                      {r.l}
                    </span>
                    <span
                      style={{
                        color: r.hi ? "#7AB87A" : "rgba(245,237,216,0.82)",
                        fontSize: "13px",
                        fontWeight: 600,
                        fontFamily: "var(--font-inter)",
                      }}
                    >
                      {r.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          05 · PROPERTIES
      ══════════════════════════════════════════ */}
      <section style={{ background: "#F8F4ED" }} className="relative z-10">
        <div
          className="max-w-7xl mx-auto px-6 lg:px-16"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between"
            style={{ marginBottom: "clamp(56px, 7vw, 88px)" }}
          >
            <div>
              <p
                style={{
                  color: "#8B7355",
                  fontSize: "10px",
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                  marginBottom: "18px",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Investment Opportunities
              </p>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(38px, 5.5vw, 68px)",
                  color: "#1A1A1A",
                  letterSpacing: "-0.04em",
                  lineHeight: "1.0",
                  fontWeight: 700,
                }}
              >
                Curated properties
                <br />
                for serious investors.
              </h2>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 mt-8 md:mt-0 transition-all duration-200 hover:opacity-70"
              style={{
                color: "#8B7355",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.04em",
                fontFamily: "var(--font-inter)",
              }}
            >
              View all properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

            {/* Featured property */}
            {properties[0] && (
              <Link
                href={`/properties/${properties[0].slug}`}
                className="group lg:col-span-2 flex flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
                style={{
                  background: "#141210",
                  boxShadow: "0 16px 64px rgba(14,12,10,0.28)",
                  position: "relative",
                }}
              >
                {/* Image */}
                <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                  <Image
                    src={properties[0].image}
                    alt={properties[0].name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to bottom, rgba(14,12,10,0.1) 0%, rgba(14,12,10,0.65) 100%)",
                    }}
                  />
                  <div style={{ position: "absolute", bottom: "18px", left: "28px", right: "28px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <span
                      style={{
                        background:
                          properties[0].status === "open"
                            ? "rgba(61,90,61,0.85)"
                            : "rgba(139,107,61,0.85)",
                        color:
                          properties[0].status === "open" ? "#A8D8A8" : "#D8B87A",
                        fontSize: "9px",
                        fontWeight: 700,
                        letterSpacing: "0.20em",
                        padding: "4px 11px",
                        borderRadius: "999px",
                        fontFamily: "var(--font-inter)",
                        backdropFilter: "blur(8px)",
                      }}
                      className="uppercase"
                    >
                      {properties[0].status === "open"
                        ? "Open for Investment"
                        : properties[0].status === "coming-soon"
                        ? "Coming Soon"
                        : "Fully Invested"}
                    </span>
                    <span
                      style={{
                        color: "rgba(245,237,216,0.60)",
                        fontSize: "9px",
                        letterSpacing: "0.18em",
                        fontFamily: "var(--font-inter)",
                        fontWeight: 600,
                      }}
                      className="uppercase"
                    >
                      {properties[0].projectType}
                    </span>
                  </div>
                </div>

                <div style={{ padding: "28px 28px 0" }}>
                  <h3
                    className="font-serif"
                    style={{
                      fontSize: "clamp(22px, 2.8vw, 28px)",
                      color: "#F5EDD8",
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      lineHeight: "1.1",
                      marginBottom: "8px",
                    }}
                  >
                    {properties[0].name}
                  </h3>
                  <div
                    className="flex items-center gap-1.5"
                    style={{ color: "rgba(245,237,216,0.40)", marginBottom: "24px" }}
                  >
                    <MapPin style={{ width: "11px", height: "11px", flexShrink: 0 }} />
                    <span style={{ fontSize: "12px", fontFamily: "var(--font-inter)" }}>
                      {properties[0].location}
                    </span>
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid rgba(255,255,255,0.07)",
                      paddingTop: "22px",
                      display: "flex",
                      gap: "28px",
                      marginBottom: "28px",
                    }}
                  >
                    {[
                      { lbl: "Min. Investment", val: `₹${(properties[0].minInvestment / 100000).toFixed(0)}L`, hi: false },
                      { lbl: "Duration",        val: properties[0].duration,                                    hi: false },
                      { lbl: "Returns",         val: "20% p.a.",                                                hi: true  },
                    ].map(({ lbl, val, hi }) => (
                      <div key={lbl}>
                        <p
                          style={{
                            color: "rgba(245,237,216,0.30)",
                            fontSize: "9px",
                            letterSpacing: "0.12em",
                            fontFamily: "var(--font-inter)",
                            marginBottom: "5px",
                          }}
                          className="uppercase"
                        >
                          {lbl}
                        </p>
                        <p
                          style={{
                            color: hi ? "#C9A87A" : "#F5EDD8",
                            fontSize: "15px",
                            fontWeight: 700,
                            fontFamily: "var(--font-inter)",
                          }}
                        >
                          {val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="mt-auto flex items-center justify-between"
                  style={{
                    padding: "17px 28px",
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <span
                    style={{
                      color: "#8B7355",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.24em",
                      fontFamily: "var(--font-inter)",
                    }}
                    className="uppercase"
                  >
                    View Opportunity
                  </span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    style={{ color: "#8B7355" }}
                  />
                </div>
              </Link>
            )}

            {/* Three compact cards */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              {properties.slice(1, 4).map((property) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  className="group flex items-center gap-5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md overflow-hidden"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #EAE4DA",
                    flex: 1,
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      position: "relative",
                      width: "100px",
                      minHeight: "100%",
                      alignSelf: "stretch",
                      flexShrink: 0,
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between flex-1 py-5 pr-5 min-w-0">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          style={{
                            background:
                              property.status === "open"
                                ? "rgba(61,90,61,0.10)"
                                : property.status === "coming-soon"
                                ? "rgba(139,107,61,0.10)"
                                : "rgba(100,100,100,0.10)",
                            color:
                              property.status === "open"
                                ? "#3D6B3D"
                                : property.status === "coming-soon"
                                ? "#8B6A30"
                                : "#6B6B6B",
                            fontSize: "9px",
                            fontWeight: 700,
                            letterSpacing: "0.16em",
                            padding: "3px 9px",
                            borderRadius: "999px",
                            fontFamily: "var(--font-inter)",
                          }}
                          className="uppercase shrink-0"
                        >
                          {property.status === "open"
                            ? "Open"
                            : property.status === "coming-soon"
                            ? "Coming Soon"
                            : "Fully Invested"}
                        </span>
                      </div>
                      <h3
                        className="font-serif"
                        style={{
                          fontSize: "16px",
                          color: "#1A1A1A",
                          fontWeight: 700,
                          letterSpacing: "-0.02em",
                          lineHeight: "1.2",
                          marginBottom: "4px",
                        }}
                      >
                        {property.name}
                      </h3>
                      <div className="flex items-center gap-1.5" style={{ color: "#9A9A9A" }}>
                        <MapPin style={{ width: "10px", height: "10px", flexShrink: 0 }} />
                        <span style={{ fontSize: "11px", fontFamily: "var(--font-inter)" }}>
                          {property.location}
                        </span>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-8 ml-4 shrink-0">
                      <div className="text-right">
                        <p
                          style={{
                            color: "#B0A898",
                            fontSize: "9px",
                            letterSpacing: "0.08em",
                            fontFamily: "var(--font-inter)",
                            marginBottom: "3px",
                          }}
                          className="uppercase"
                        >
                          Min
                        </p>
                        <p
                          style={{
                            color: "#1A1A1A",
                            fontSize: "14px",
                            fontWeight: 700,
                            fontFamily: "var(--font-inter)",
                          }}
                        >
                          ₹{(property.minInvestment / 100000).toFixed(0)}L
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          style={{
                            color: "#B0A898",
                            fontSize: "9px",
                            letterSpacing: "0.08em",
                            fontFamily: "var(--font-inter)",
                            marginBottom: "3px",
                          }}
                          className="uppercase"
                        >
                          Duration
                        </p>
                        <p
                          style={{
                            color: "#1A1A1A",
                            fontSize: "14px",
                            fontWeight: 700,
                            fontFamily: "var(--font-inter)",
                          }}
                        >
                          {property.duration}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className="w-4 h-4 ml-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: "#C0B08A" }}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          06 · WHY DNA
      ══════════════════════════════════════════ */}
      <section
        style={{ background: "#0C0A08" }}
        className="relative z-10 overflow-hidden"
      >
        {/* Full-bleed architectural image */}
        <div
          className="absolute inset-0"
          style={{ opacity: 0.12 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80"
            alt=""
            fill
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(139,115,85,0.10) 0%, transparent 65%)",
          }}
        />

        <div
          className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* LEFT — Visual composition */}
            <div className="order-2 lg:order-1 relative">
              <div
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  height: "clamp(360px, 48vw, 560px)",
                  position: "relative",
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=85"
                  alt="DNA Investment — verified real assets"
                  fill
                  className="object-cover"
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(145deg, rgba(12,10,8,0.20) 0%, rgba(12,10,8,0.55) 100%)",
                  }}
                />

                {/* Floating stat pills */}
                <div
                  className="absolute"
                  style={{
                    top: "7%",
                    right: "7%",
                    background: "rgba(14,11,8,0.80)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(201,168,100,0.22)",
                    borderRadius: "12px",
                    padding: "12px 18px",
                  }}
                >
                  <p
                    style={{
                      color: "rgba(245,237,216,0.40)",
                      fontSize: "9px",
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.12em",
                      marginBottom: "4px",
                    }}
                    className="uppercase"
                  >
                    Target Returns
                  </p>
                  <p
                    className="font-serif"
                    style={{
                      color: "#C9A87A",
                      fontSize: "22px",
                      fontWeight: 700,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    20% p.a.
                  </p>
                </div>

                <div
                  className="absolute"
                  style={{
                    bottom: "7%",
                    left: "7%",
                    background: "rgba(14,11,8,0.80)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(90,138,90,0.22)",
                    borderRadius: "12px",
                    padding: "12px 18px",
                  }}
                >
                  <p
                    style={{
                      color: "rgba(245,237,216,0.40)",
                      fontSize: "9px",
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.12em",
                      marginBottom: "4px",
                    }}
                    className="uppercase"
                  >
                    Assets Deployed
                  </p>
                  <p
                    className="font-serif"
                    style={{
                      color: "#F5EDD8",
                      fontSize: "22px",
                      fontWeight: 700,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    ₹50 Cr+
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT — Content */}
            <div className="order-1 lg:order-2">
              <p
                style={{
                  color: "#8B7355",
                  fontSize: "10px",
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                  marginBottom: "18px",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Why DNA Investment
              </p>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(36px, 4.5vw, 58px)",
                  color: "#F5EDD8",
                  letterSpacing: "-0.04em",
                  lineHeight: "1.05",
                  fontWeight: 700,
                  marginBottom: "22px",
                }}
              >
                Built for serious
                <br />
                investors.
              </h2>
              <p
                style={{
                  color: "rgba(245,237,216,0.50)",
                  fontSize: "16px",
                  lineHeight: "1.85",
                  maxWidth: "420px",
                  marginBottom: "48px",
                  fontFamily: "var(--font-inter)",
                }}
              >
                Three core pillars that make DNA Investment different from
                every other platform in the market.
              </p>

              <div
                style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "40px" }}
              >
                {[
                  {
                    Icon: Shield,
                    title: "Real Assets",
                    desc: "Every rupee tied to a verified, physically existing real-estate property. Documented and legal.",
                  },
                  {
                    Icon: Eye,
                    title: "Full Transparency",
                    desc: "Every fee, return, and exit term shown before you sign. No fine print. No surprises.",
                  },
                  {
                    Icon: Cpu,
                    title: "Technology-Backed",
                    desc: "End-to-end digital onboarding, document management, and real-time investment tracking.",
                  },
                  {
                    Icon: Users,
                    title: "Investor Visibility",
                    desc: "Track your investment status, payments, and documentation at any time.",
                  },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="flex gap-5 items-start">
                    <div
                      className="shrink-0"
                      style={{
                        width: "38px",
                        height: "38px",
                        background: "rgba(201,168,100,0.08)",
                        border: "1px solid rgba(201,168,100,0.18)",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: "2px",
                      }}
                    >
                      <Icon
                        style={{ color: "#C9A87A", width: "16px", height: "16px" }}
                      />
                    </div>
                    <div>
                      <h4
                        style={{
                          color: "#F5EDD8",
                          fontSize: "15px",
                          fontWeight: 600,
                          marginBottom: "4px",
                          fontFamily: "var(--font-inter)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {title}
                      </h4>
                      <p
                        style={{
                          color: "rgba(245,237,216,0.45)",
                          fontSize: "13px",
                          lineHeight: "1.75",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  paddingTop: "28px",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {[
                  { Icon: FileText, label: "Structured Process" },
                  { Icon: Lock,     label: "Legally Protected"  },
                ].map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "999px",
                      padding: "7px 15px",
                    }}
                  >
                    <Icon style={{ width: "12px", height: "12px", color: "#8B7355" }} />
                    <span
                      style={{
                        color: "rgba(245,237,216,0.55)",
                        fontSize: "12px",
                        fontFamily: "var(--font-inter)",
                        fontWeight: 500,
                      }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          07 · YOUR MONEY, ALWAYS VISIBLE
      ══════════════════════════════════════════ */}
      <section style={{ background: "#FFFFFF" }} className="relative z-10">
        <div
          className="max-w-7xl mx-auto px-6 lg:px-16"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

            {/* LEFT */}
            <div>
              <p
                style={{
                  color: "#8B7355",
                  fontSize: "10px",
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                  marginBottom: "18px",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Investor Dashboard
              </p>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(36px, 4.5vw, 58px)",
                  color: "#1A1A1A",
                  letterSpacing: "-0.04em",
                  lineHeight: "1.05",
                  fontWeight: 700,
                  marginBottom: "22px",
                }}
              >
                Your money,
                <br />
                always visible.
              </h2>
              <p
                style={{
                  color: "#6A6055",
                  fontSize: "16px",
                  lineHeight: "1.85",
                  maxWidth: "400px",
                  marginBottom: "44px",
                  fontFamily: "var(--font-inter)",
                }}
              >
                See exactly where your capital is allocated, track each payment,
                and access your documents — all in one place.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { Icon: TrendingUp, label: "Investment Information", desc: "Live plan details and projected returns"  },
                  { Icon: FileText,   label: "Payment Schedule",       desc: "Upcoming and past disbursements"          },
                  { Icon: Shield,     label: "Documents",              desc: "Agreements and legal confirmations"       },
                  { Icon: Eye,        label: "Investment Status",      desc: "Active, pending, or completed"            },
                ].map(({ Icon, label, desc }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4"
                    style={{
                      padding: "15px 18px",
                      background: "#F8F4ED",
                      borderRadius: "12px",
                      border: "1px solid #EDE6DC",
                    }}
                  >
                    <div
                      style={{
                        width: "34px",
                        height: "34px",
                        background: "#FFFFFF",
                        borderRadius: "8px",
                        border: "1px solid #E0D8CC",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon style={{ width: "14px", height: "14px", color: "#8B7355" }} />
                    </div>
                    <div>
                      <p
                        style={{
                          color: "#1A1A1A",
                          fontSize: "14px",
                          fontWeight: 600,
                          fontFamily: "var(--font-inter)",
                          marginBottom: "1px",
                        }}
                      >
                        {label}
                      </p>
                      <p
                        style={{
                          color: "#9A9A9A",
                          fontSize: "12px",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Dashboard preview */}
            <div>
              <div
                style={{
                  background: "#141210",
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "0 24px 80px rgba(20,18,16,0.20)",
                }}
              >
                <div
                  style={{
                    padding: "24px 26px",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <p
                      style={{
                        color: "rgba(245,237,216,0.38)",
                        fontSize: "10px",
                        fontFamily: "var(--font-inter)",
                        letterSpacing: "0.10em",
                        marginBottom: "4px",
                      }}
                      className="uppercase"
                    >
                      Portfolio
                    </p>
                    <p
                      className="font-serif"
                      style={{
                        color: "#F5EDD8",
                        fontSize: "20px",
                        fontWeight: 700,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      My Investments
                    </p>
                  </div>
                  <span
                    style={{
                      background: "rgba(90,138,90,0.18)",
                      color: "#7AB87A",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      padding: "4px 11px",
                      borderRadius: "999px",
                      fontFamily: "var(--font-inter)",
                      border: "1px solid rgba(90,138,90,0.28)",
                    }}
                    className="uppercase"
                  >
                    Active
                  </span>
                </div>

                <div style={{ padding: "6px 0" }}>
                  {[
                    { plan: "Direct Cash Investment", amount: "₹5,00,000", returns: "+1 Lakh", pct: 60 },
                    { plan: "EMI Investment",          amount: "₹2,00,000", returns: "+₹22,000", pct: 35 },
                  ].map((row, i) => (
                    <div
                      key={row.plan}
                      style={{
                        padding: "18px 26px",
                        borderBottom:
                          i < 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                      }}
                    >
                      <div
                        className="flex items-center justify-between"
                        style={{ marginBottom: "10px" }}
                      >
                        <div>
                          <p
                            style={{
                              color: "rgba(245,237,216,0.85)",
                              fontSize: "14px",
                              fontWeight: 600,
                              fontFamily: "var(--font-inter)",
                              marginBottom: "3px",
                            }}
                          >
                            {row.plan}
                          </p>
                          <p
                            style={{
                              color: "rgba(245,237,216,0.30)",
                              fontSize: "11px",
                              fontFamily: "var(--font-inter)",
                            }}
                          >
                            {row.amount} invested
                          </p>
                        </div>
                        <div className="text-right">
                          <p
                            style={{
                              color: "#7AB87A",
                              fontSize: "14px",
                              fontWeight: 700,
                              fontFamily: "var(--font-inter)",
                            }}
                          >
                            {row.returns}
                          </p>
                          <p
                            style={{
                              color: "rgba(245,237,216,0.28)",
                              fontSize: "10px",
                              fontFamily: "var(--font-inter)",
                            }}
                          >
                            earned so far
                          </p>
                        </div>
                      </div>
                      <div
                        style={{
                          height: "2px",
                          background: "rgba(255,255,255,0.06)",
                          borderRadius: "999px",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${row.pct}%`,
                            background: "linear-gradient(to right, #2D4A2D, #7AB87A)",
                            borderRadius: "999px",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: "20px 26px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <p
                      style={{
                        color: "rgba(245,237,216,0.35)",
                        fontSize: "10px",
                        fontFamily: "var(--font-inter)",
                        marginBottom: "4px",
                      }}
                    >
                      Total Deployed
                    </p>
                    <p
                      className="font-serif"
                      style={{
                        color: "#F5EDD8",
                        fontSize: "20px",
                        fontWeight: 700,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      ₹7,00,000
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full transition-all duration-200 hover:opacity-80"
                    style={{
                      background: "rgba(201,168,100,0.12)",
                      border: "1px solid rgba(201,168,100,0.22)",
                      color: "#C9A87A",
                      fontSize: "12px",
                      fontWeight: 600,
                      padding: "8px 16px",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    View Dashboard <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          08 · INVESTOR JOURNEY
      ══════════════════════════════════════════ */}
      <section style={{ background: "#F8F4ED" }} className="relative z-10">
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, transparent, #D4CFC4 20%, #D4CFC4 80%, transparent)",
          }}
        />
        <div
          className="max-w-7xl mx-auto px-6 lg:px-16"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          <div className="text-center" style={{ marginBottom: "clamp(64px, 9vw, 100px)" }}>
            <p
              style={{
                color: "#8B7355",
                fontSize: "10px",
                letterSpacing: "0.34em",
                fontWeight: 700,
                marginBottom: "16px",
                fontFamily: "var(--font-inter)",
              }}
              className="uppercase"
            >
              How It Works
            </p>
            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(34px, 4.5vw, 54px)",
                color: "#1A1A1A",
                letterSpacing: "-0.04em",
                lineHeight: "1.1",
                fontWeight: 700,
              }}
            >
              Your journey to wealth.
            </h2>
          </div>

          <div className="relative">
            {/* Desktop: horizontal connecting line */}
            <div
              className="hidden lg:block absolute top-[22px] left-0 right-0"
              style={{
                height: "1px",
                background:
                  "linear-gradient(to right, transparent, #D4CFC4 8%, #D4CFC4 92%, transparent)",
              }}
              aria-hidden="true"
            />

            {/* Mobile: vertical connecting line */}
            <div
              className="lg:hidden absolute left-[21px] top-0 bottom-0"
              style={{
                width: "1px",
                background: "linear-gradient(to bottom, transparent, #D4CFC4 5%, #D4CFC4 95%, transparent)",
              }}
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 sm:gap-8 lg:gap-6">
              {[
                { num: "01", title: "Discover",       desc: "Browse investment plans and property opportunities."            },
                { num: "02", title: "Understand",     desc: "Read full plan details, terms, and projected returns."          },
                { num: "03", title: "Calculate",      desc: "Use our calculator to model your expected returns."             },
                { num: "04", title: "Apply & Invest", desc: "Complete onboarding and fund your investment digitally."        },
                { num: "05", title: "Track",          desc: "Monitor payments, documents and status on your dashboard."      },
              ].map(({ num, title, desc }, idx, arr) => (
                <li
                  key={num}
                  className="relative flex lg:block items-start gap-5 lg:gap-0"
                  style={{ paddingBottom: idx < arr.length - 1 ? "clamp(28px,4vw,40px)" : "0" }}
                >
                  {/* Step circle */}
                  <div
                    className="flex items-center justify-center shrink-0 lg:mx-0 lg:mb-7"
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "#FFFFFF",
                      border: "1px solid #E0D8CC",
                      boxShadow: "0 2px 12px rgba(26,26,26,0.07)",
                      position: "relative",
                      zIndex: 1,
                    }}
                    aria-hidden="true"
                  >
                    <span
                      style={{
                        color: "#9A7228",
                        fontSize: "12px",
                        fontWeight: 800,
                        fontFamily: "var(--font-inter)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {num}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex-1 pt-2 lg:pt-0">
                    <h3
                      className="font-serif"
                      style={{
                        fontSize: "clamp(16px,1.6vw,19px)",
                        color: "#1A1A1A",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        marginBottom: "8px",
                      }}
                    >
                      {title}
                    </h3>
                    <p
                      style={{
                        color: "#8A8078",
                        fontSize: "13px",
                        lineHeight: "1.80",
                        fontFamily: "var(--font-inter)",
                      }}
                    >
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          09 · DNA FINSERV
      ══════════════════════════════════════════ */}
      <section style={{ background: "#FFFFFF" }} className="relative z-10">
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, transparent, #D4CFC4 20%, #D4CFC4 80%, transparent)",
          }}
        />
        <div
          className="max-w-7xl mx-auto px-6 lg:px-16"
          style={{
            paddingTop: "clamp(96px, 14vw, 160px)",
            paddingBottom: "clamp(96px, 14vw, 160px)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

            {/* LEFT */}
            <div>
              <p
                style={{
                  color: "#8B7355",
                  fontSize: "10px",
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                  marginBottom: "18px",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Financial Partner
              </p>
              <p
                style={{
                  color: "#B0A898",
                  fontSize: "15px",
                  letterSpacing: "0.01em",
                  marginBottom: "6px",
                  fontFamily: "var(--font-inter)",
                }}
              >
                Powered by
              </p>
              <h2
                className="font-serif"
                style={{
                  fontSize: "clamp(38px, 5vw, 62px)",
                  color: "#1A1A1A",
                  letterSpacing: "-0.04em",
                  lineHeight: "1.0",
                  fontWeight: 700,
                  marginBottom: "24px",
                }}
              >
                DNA Finserv.
              </h2>
              <p
                style={{
                  color: "#6A6055",
                  fontSize: "16px",
                  lineHeight: "1.85",
                  maxWidth: "420px",
                  marginBottom: "36px",
                  fontFamily: "var(--font-inter)",
                }}
              >
                DNA Investment is backed by DNA Finserv, our registered financial
                partner ensuring all investments are structured under proper
                regulatory frameworks.
              </p>
              <Link
                href="/dna-finserv"
                className="inline-flex items-center gap-2 transition-all duration-200 hover:opacity-70"
                style={{
                  color: "#8B7355",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  fontFamily: "var(--font-inter)",
                }}
              >
                Learn about DNA Finserv <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* RIGHT */}
            <div>
              <div
                style={{
                  background: "#141210",
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "0 24px 80px rgba(20,18,16,0.20)",
                }}
              >
                <div
                  style={{
                    padding: "32px 32px 28px",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex items-center gap-5">
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        background: "linear-gradient(135deg, #8B7355, #A68B68)",
                        borderRadius: "13px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3
                        className="font-serif"
                        style={{
                          color: "#F5EDD8",
                          fontSize: "21px",
                          fontWeight: 700,
                          letterSpacing: "-0.03em",
                        }}
                      >
                        DNA Finserv
                      </h3>
                      <p
                        style={{
                          color: "rgba(245,237,216,0.38)",
                          fontSize: "9px",
                          letterSpacing: "0.22em",
                          fontFamily: "var(--font-inter)",
                          fontWeight: 600,
                        }}
                        className="uppercase"
                      >
                        Registered Financial Partner
                      </p>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "28px 32px 32px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "13px" }}>
                    {[
                      "SEBI registered investment advisor",
                      "Compliant with RBI guidelines",
                      "Regular audits and disclosures",
                      "Transparent fee structure",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-4">
                        <div
                          style={{
                            width: "20px",
                            height: "20px",
                            background: "rgba(61,90,61,0.18)",
                            borderRadius: "50%",
                            border: "1px solid rgba(61,90,61,0.32)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <CheckCircle
                            style={{ width: "11px", height: "11px", color: "#7AB87A" }}
                          />
                        </div>
                        <span
                          style={{
                            color: "rgba(245,237,216,0.70)",
                            fontSize: "14px",
                            fontFamily: "var(--font-inter)",
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          10 · CINEMATIC CTA
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden z-10" style={{ minHeight: "72vh", display: "flex", alignItems: "center" }}>

        {/* Architectural background */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85"
            alt="Start building wealth"
            fill
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(170deg, rgba(8,6,4,0.82) 0%, rgba(8,6,4,0.70) 50%, rgba(8,6,4,0.85) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 50% 60%, rgba(160,120,48,0.12) 0%, transparent 70%)",
          }}
        />

        <div
          className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-16 text-center"
          style={{
            paddingTop: "clamp(100px, 14vw, 160px)",
            paddingBottom: "clamp(100px, 14vw, 160px)",
          }}
        >
          <p
            style={{
              color: "rgba(201,168,100,0.65)",
              fontSize: "10px",
              letterSpacing: "0.38em",
              fontWeight: 700,
              marginBottom: "28px",
              fontFamily: "var(--font-inter)",
            }}
            className="uppercase"
          >
            Get Started Today
          </p>

          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(44px, 8.5vw, 96px)",
              letterSpacing: "-0.05em",
              lineHeight: "1.0",
              fontWeight: 300,
              marginBottom: "0",
              color: "#F5EDD8",
            }}
          >
            Start building wealth
          </h2>
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(44px, 8.5vw, 96px)",
              letterSpacing: "-0.05em",
              lineHeight: "1.0",
              fontWeight: 700,
              marginBottom: "32px",
            }}
          >
            <em
              style={{
                fontStyle: "italic",
                color: "#C9A87A",
              }}
            >
              with real estate.
            </em>
          </h2>

          <p
            style={{
              color: "rgba(245,237,216,0.52)",
              fontSize: "clamp(15px, 1.5vw, 18px)",
              lineHeight: "1.85",
              maxWidth: "500px",
              margin: "0 auto 52px",
              fontFamily: "var(--font-inter)",
            }}
          >
            Four investment plans. Verified real assets. Returns up to 20%&nbsp;p.a.
            Starting from 1 Lakh — fully documented and transparent.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/investment-plans"
              className="inline-flex items-center justify-center gap-3 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #C9A864, #A07830)",
                color: "#0A0805",
                fontSize: "15px",
                padding: "16px 32px",
                boxShadow: "0 8px 36px rgba(201,168,100,0.40)",
                letterSpacing: "0.01em",
                fontWeight: 700,
                minHeight: "52px",
              }}
            >
              Explore Investment Plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center gap-3 font-medium rounded-full border transition-all duration-300 hover:border-[rgba(245,237,216,0.35)]"
              style={{
                borderColor: "rgba(245,237,216,0.20)",
                color: "rgba(245,237,216,0.75)",
                fontSize: "15px",
                padding: "16px 32px",
                letterSpacing: "0.01em",
                minHeight: "52px",
              }}
            >
              <BarChart3 className="w-4 h-4" style={{ color: "#C9A864", opacity: 0.8 }} aria-hidden="true" />
              Calculate Returns
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
