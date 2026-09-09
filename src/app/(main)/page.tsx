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
    el.style.transform = "translateY(20px)";
    el.style.transition = `opacity 0.80s ease ${delay}ms, transform 0.80s ease ${delay}ms`;
    const t = setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 60);
    return () => clearTimeout(t);
  }, [delay]);
  return ref;
}

/* ─────────────────────────────────────────────────
   Inline SVG growth spark-line
───────────────────────────────────────────────── */
function GrowthLine() {
  return (
    <svg
      viewBox="0 0 260 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ width: "100%", height: "64px", display: "block" }}
    >
      <line x1="0" y1="68" x2="260" y2="68" stroke="rgba(154,114,40,0.10)" strokeWidth="1" />
      <path
        d="M0 58 C30 58 40 52 60 46 C80 40 95 38 115 28 C135 18 155 14 175 10 C195 6 215 5 260 4 L260 68 L0 68 Z"
        fill="url(#areaGrad)"
        opacity="0.18"
      />
      <path
        d="M0 58 C30 58 40 52 60 46 C80 40 95 38 115 28 C135 18 155 14 175 10 C195 6 215 5 260 4"
        stroke="url(#lineGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="260" cy="4" r="3.5" fill="#9A7228" opacity="0.80" />
      <circle cx="260" cy="4" r="6" fill="#9A7228" opacity="0.15" />
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(154,114,40,0.25)" />
          <stop offset="100%" stopColor="#9A7228" />
        </linearGradient>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A7228" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#9A7228" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Home() {
  const fade0 = useFadeIn(60);
  const fade1 = useFadeIn(160);
  const fade2 = useFadeIn(280);
  const fade3 = useFadeIn(400);
  const fade4 = useFadeIn(520);
  const fade5 = useFadeIn(300);

  return (
    <div style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }} className="min-h-screen">

      {/* ══════════════════════════════════════════
          01 · HERO
      ══════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        aria-label="Hero"
        style={{
          minHeight: "clamp(600px, 88vh, 1020px)",
          display: "flex",
          flexDirection: "column",
          background: "#F2EDE4",
        }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #F5F0E8 0%, #EDE7DC 55%, #E8E0D4 100%)" }} />

        {/* Champagne radial glow — upper left */}
        <div className="absolute pointer-events-none" style={{
          top: "-15%", left: "-8%",
          width: "80vw", height: "80vw",
          maxWidth: "960px", maxHeight: "960px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,100,0.11) 0%, rgba(201,168,100,0.05) 40%, transparent 70%)",
        }} />

        {/* Secondary glow — lower right */}
        <div className="absolute pointer-events-none" style={{
          bottom: "-5%", right: "-5%",
          width: "60vw", height: "60vw",
          maxWidth: "780px", maxHeight: "780px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(180,155,110,0.08) 0%, transparent 65%)",
        }} />

        {/* Top hairline */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{
          height: "1px",
          background: "linear-gradient(to right, transparent, rgba(160,130,80,0.14) 20%, rgba(160,130,80,0.14) 80%, transparent)",
        }} />

        {/* Architectural SVG — desktop right half only */}
        <svg
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: 0, right: 0, bottom: 0, width: "50%", height: "100%" }}
          viewBox="0 0 580 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <line x1="72"  y1="0" x2="72"  y2="900" stroke="rgba(160,130,80,0.07)" strokeWidth="1"/>
          <line x1="188" y1="0" x2="188" y2="900" stroke="rgba(160,130,80,0.055)" strokeWidth="1"/>
          <line x1="316" y1="0" x2="316" y2="900" stroke="rgba(160,130,80,0.045)" strokeWidth="1"/>
          <line x1="460" y1="0" x2="460" y2="900" stroke="rgba(160,130,80,0.035)" strokeWidth="1"/>
          <line x1="0" y1="130" x2="580" y2="130" stroke="rgba(160,130,80,0.06)" strokeWidth="1"/>
          <line x1="0" y1="300" x2="580" y2="300" stroke="rgba(160,130,80,0.05)" strokeWidth="1"/>
          <line x1="0" y1="490" x2="580" y2="490" stroke="rgba(160,130,80,0.05)" strokeWidth="1"/>
          <line x1="0" y1="690" x2="580" y2="690" stroke="rgba(160,130,80,0.04)" strokeWidth="1"/>
          <rect x="205" y="108" width="148" height="600" stroke="rgba(160,130,80,0.09)" strokeWidth="1" fill="rgba(201,168,100,0.018)"/>
          <rect x="225" y="88"  width="108" height="620" stroke="rgba(160,130,80,0.065)" strokeWidth="1" fill="none"/>
          {[148,185,222,259,296,333,370,407,444,481,518,555,592].map((y, i) => (
            <line key={`f${i}`} x1="205" y1={y} x2="353" y2={y} stroke="rgba(160,130,80,0.055)" strokeWidth="0.75"/>
          ))}
          {[0,1,2,3].map(col =>
            [0,1,2,3,4,5,6,7,8,9,10,11,12].map((row) => (
              <rect
                key={`w-${col}-${row}`}
                x={213 + col * 34}
                y={157 + row * 37}
                width="23"
                height="27"
                stroke="rgba(160,130,80,0.075)"
                strokeWidth="0.75"
                fill="none"
              />
            ))
          )}
          <path d="M205 108 l0 -18 l18 0" stroke="rgba(160,130,80,0.17)" strokeWidth="1.2" fill="none"/>
          <path d="M353 108 l0 -18 l-18 0" stroke="rgba(160,130,80,0.17)" strokeWidth="1.2" fill="none"/>
          <path d="M205 708 l0 18 l18 0" stroke="rgba(160,130,80,0.17)" strokeWidth="1.2" fill="none"/>
          <path d="M353 708 l0 18 l-18 0" stroke="rgba(160,130,80,0.17)" strokeWidth="1.2" fill="none"/>
          <line x1="279" y1="96" x2="279" y2="106" stroke="rgba(160,130,80,0.20)" strokeWidth="1.2"/>
          <line x1="274" y1="101" x2="284" y2="101" stroke="rgba(160,130,80,0.20)" strokeWidth="1.2"/>
          <rect x="368" y="210" width="70" height="498" stroke="rgba(160,130,80,0.055)" strokeWidth="0.75" fill="none"/>
          {[250,286,322,358,394,430,466,502,538,574,610,646].map((y, i) => (
            <line key={`sf${i}`} x1="368" y1={y} x2="438" y2={y} stroke="rgba(160,130,80,0.038)" strokeWidth="0.6"/>
          ))}
        </svg>

        {/* Left vertical rule — desktop only */}
        <div className="absolute pointer-events-none hidden lg:block" style={{
          top: "14%", bottom: "14%",
          left: "calc(50% - 360px)",
          width: "1px",
          background: "linear-gradient(to bottom, transparent, rgba(160,130,80,0.13) 22%, rgba(160,130,80,0.13) 78%, transparent)",
        }} />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{
          height: "140px",
          background: "linear-gradient(to top, #F8F4ED, transparent)",
        }} />

        {/* ── CONTENT ── */}
        <div
          className="relative z-10 flex-1 w-full max-w-7xl mx-auto"
          style={{
            paddingTop: "clamp(88px, 12vh, 128px)",
            paddingBottom: "clamp(40px, 5vh, 72px)",
            paddingLeft: "clamp(20px, 5vw, 80px)",
            paddingRight: "clamp(20px, 5vw, 80px)",
          }}
        >
          {/*
            Mobile order:
              1. Eyebrow
              2. Headline
              3. Return highlight
              4. Description + CTAs
              5. Trust strip
              6. Investment visualization card
            Desktop: side-by-side (content left, card right)
          */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between" style={{ gap: "clamp(40px, 5vw, 64px)" }}>

            {/* ── LEFT: Brand + Message ── */}
            <div className="flex-1 hero-content-mobile-first" style={{ maxWidth: "580px" }}>

              {/* Eyebrow */}
              <div ref={fade0} className="flex items-center gap-3" style={{ marginBottom: "clamp(18px, 2.2vh, 28px)" }}>
                <span style={{
                  width: "24px", height: "1px",
                  background: "rgba(154,114,40,0.50)",
                  display: "inline-block", flexShrink: 0,
                }} />
                <span style={{
                  color: "#9A7228",
                  fontSize: "clamp(8px, 0.8vw, 9.5px)",
                  letterSpacing: "0.32em",
                  fontWeight: 700,
                  fontFamily: "var(--font-inter)",
                }} className="uppercase">
                  Real Estate Investment Platform
                </span>
              </div>

              {/* Headline */}
              <div ref={fade1} style={{ marginBottom: "clamp(16px, 2vh, 24px)" }}>
                <h1 style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "clamp(36px, 6vw, 84px)",
                  lineHeight: "1.04",
                  letterSpacing: "-0.03em",
                  color: "#1A1208",
                  fontWeight: 300,
                  margin: 0,
                }}>
                  Invest Your Money 
                  <br />
                  <span style={{ fontWeight: 700, display: "block", marginTop: "0.04em" }}>
                    in Real Assets.
                  </span>
                </h1>
              </div>

              {/* Return highlight */}
              <div ref={fade2} style={{ marginBottom: "clamp(18px, 2.2vh, 28px)" }}>
                <div style={{
                  display: "inline-flex",
                  alignItems: "baseline",
                  gap: "10px",
                  background: "rgba(154,114,40,0.07)",
                  border: "1px solid rgba(154,114,40,0.18)",
                  borderRadius: "6px",
                  padding: "9px 16px",
                  flexWrap: "wrap",
                }}>
                  <span style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "clamp(17px, 2.1vw, 25px)",
                    fontWeight: 700,
                    color: "#9A7228",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}>
                    Get Sure 20% Return.
                  </span>
                  <span style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "clamp(9px, 0.85vw, 11px)",
                    color: "#B0944A",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    alignSelf: "center",
                  }}>
                    20% p.a.*
                  </span>
                </div>
              </div>

              {/* Supporting text */}
              <div ref={fade3}>
                <p style={{
                  fontSize: "clamp(14px, 1.2vw, 16px)",
                  color: "#6E6050",
                  lineHeight: "1.75",
                  maxWidth: "460px",
                  marginBottom: "clamp(24px, 3vh, 36px)",
                  fontFamily: "var(--font-inter)",
                }}>
                  Explore structured real-estate investment opportunities designed
                  around transparency, clarity and long-term value.
                </p>

                {/* CTAs */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <Link
                    href="/investment-plans"
                    className="inline-flex items-center justify-center gap-2.5 font-semibold transition-all duration-300 group hero-cta-wrap"
                    style={{
                      background: "#1C1812",
                      color: "#F2EDE4",
                      fontSize: "clamp(13px, 1.1vw, 14px)",
                      padding: "clamp(13px, 1.5vh, 16px) clamp(20px, 2.5vw, 30px)",
                      borderRadius: "999px",
                      letterSpacing: "0.01em",
                      fontWeight: 600,
                      boxShadow: "0 4px 20px rgba(28,24,18,0.20)",
                      minHeight: "52px",
                      flex: "1 1 auto",
                      maxWidth: "260px",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.background = "#2A2410";
                      (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.background = "#1C1812";
                      (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                    }}
                  >
                    Explore Investment Plans
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/calculator"
                    className="inline-flex items-center justify-center gap-2 font-medium border transition-all duration-300 group"
                    style={{
                      borderColor: "rgba(28,24,18,0.22)",
                      color: "#3A3020",
                      fontSize: "clamp(13px, 1.1vw, 14px)",
                      padding: "clamp(13px, 1.5vh, 16px) clamp(20px, 2.5vw, 30px)",
                      borderRadius: "999px",
                      background: "transparent",
                      minHeight: "52px",
                      flex: "1 1 auto",
                      maxWidth: "240px",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = "#9A7228";
                      (e.currentTarget as HTMLElement).style.color = "#9A7228";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(28,24,18,0.22)";
                      (e.currentTarget as HTMLElement).style.color = "#3A3020";
                    }}
                  >
                    Calculate Your Investment
                  </Link>
                </div>
              </div>

              {/* Trust strip */}
              <div ref={fade4} style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 0,
                rowGap: "6px",
                marginTop: "clamp(24px, 3.5vh, 44px)",
                paddingTop: "clamp(16px, 2vh, 24px)",
                borderTop: "1px solid rgba(160,130,80,0.14)",
              }}>
                {["Structured Plans", "Real Estate Backed", "Digital Experience"].map((label, i) => (
                  <div key={label} className="flex items-center gap-2">
                    {i > 0 && (
                      <span style={{
                        width: "3px", height: "3px",
                        borderRadius: "50%",
                        background: "rgba(154,114,40,0.35)",
                        display: "inline-block",
                        margin: "0 6px",
                      }} />
                    )}
                    <span style={{
                      color: "#8A7860",
                      fontSize: "clamp(8px, 0.8vw, 9px)",
                      letterSpacing: "0.26em",
                      fontWeight: 700,
                      fontFamily: "var(--font-inter)",
                    }} className="uppercase">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Investment Visualization ── */}
            <div
              ref={fade5}
              className="shrink-0 hero-visual-mobile-last w-full lg:w-auto"
              style={{
                maxWidth: "min(390px, 100%)",
                marginLeft: "auto",
                marginRight: "auto",
                width: "100%",
                minWidth: 0,
              }}
            >
              <div style={{
                background: "#FDFAF5",
                border: "1px solid rgba(160,130,80,0.20)",
                borderTop: "2px solid rgba(154,114,40,0.35)",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 24px 72px rgba(28,24,18,0.12), 0 6px 20px rgba(28,24,18,0.07)",
              }}>
                {/* Header bar */}
                <div style={{
                  padding: "12px 20px",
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
                    DNA Investment
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#9A7228", opacity: 0.55, display: "inline-block" }} />
                    <span style={{ fontSize: "9px", color: "#B0A090", fontFamily: "var(--font-inter)", letterSpacing: "0.08em" }}>LIVE</span>
                  </div>
                </div>

                {/* 20% Return hero */}
                <div style={{
                  padding: "clamp(16px,3vw,24px) clamp(16px,3vw,22px) clamp(12px,2vw,18px)",
                  borderBottom: "1px solid rgba(160,130,80,0.10)",
                }}>
                  <p style={{
                    color: "#B0A090",
                    fontSize: "clamp(7px, 0.8vw, 8.5px)",
                    letterSpacing: "0.22em",
                    fontWeight: 600,
                    fontFamily: "var(--font-inter)",
                    marginBottom: "4px",
                    textTransform: "uppercase",
                  }}>
                    Illustrative Annual Return
                  </p>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <p style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "clamp(48px, 9vw, 72px)",
                      lineHeight: "1",
                      letterSpacing: "-0.04em",
                      fontWeight: 700,
                      color: "#9A7228",
                    }}>
                      20%
                    </p>
                    <div>
                      <p style={{ fontFamily: "var(--font-inter)", fontSize: "clamp(11px,1.2vw,13px)", color: "#9A7228", fontWeight: 600, lineHeight: 1, marginBottom: "2px" }}>p.a.</p>
                      <p style={{ fontFamily: "var(--font-inter)", fontSize: "clamp(8px,0.8vw,9px)", color: "#C0B0A0", letterSpacing: "0.06em", lineHeight: 1 }}>per annum</p>
                    </div>
                  </div>
                  <p style={{ color: "#C0B0A0", fontSize: "clamp(9px,0.9vw,10px)", fontFamily: "var(--font-inter)", marginTop: "3px" }}>
                    as per applicable investment terms*
                  </p>
                </div>

                {/* Sparkline */}
                <div style={{ padding: "clamp(10px,2vw,16px) clamp(16px,3vw,22px) clamp(6px,1vw,10px)", borderBottom: "1px solid rgba(160,130,80,0.08)" }}>
                  <GrowthLine />
                </div>

                {/* Example */}
                <div style={{ padding: "clamp(12px,2.5vw,18px) clamp(16px,3vw,22px)", borderBottom: "1px solid rgba(160,130,80,0.10)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "8px" }}>
                    <div>
                      <p style={{ color: "#B0A090", fontSize: "clamp(7px,0.75vw,8.5px)", letterSpacing: "0.18em", fontFamily: "var(--font-inter)", fontWeight: 600, marginBottom: "4px", textTransform: "uppercase" }}>
                        Investment Example
                      </p>
                      <p style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(17px,2.8vw,21px)", fontWeight: 600, color: "#2A2218", letterSpacing: "-0.02em", lineHeight: 1 }}>
                        ₹12,00,000
                      </p>
                    </div>
                    <ArrowRight style={{ width: "12px", height: "12px", color: "rgba(154,114,40,0.32)", flexShrink: 0, marginBottom: "2px" }} />
                    <div style={{ textAlign: "right" }}>
                      <p style={{ color: "#B0A090", fontSize: "clamp(7px,0.75vw,8.5px)", letterSpacing: "0.18em", fontFamily: "var(--font-inter)", fontWeight: 600, marginBottom: "4px", textTransform: "uppercase" }}>
                        Illustrative Value
                      </p>
                      <p style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(17px,2.8vw,21px)", fontWeight: 700, color: "#9A7228", letterSpacing: "-0.02em", lineHeight: 1 }}>
                        ₹14,40,000
                      </p>
                    </div>
                  </div>
                  {/* Progress */}
                  <div style={{ position: "relative", height: "2px", background: "rgba(160,130,80,0.12)", borderRadius: "999px", overflow: "hidden", marginTop: "12px" }}>
                    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "83%", background: "linear-gradient(to right, rgba(154,114,40,0.35), #9A7228)", borderRadius: "999px" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                    <span style={{ color: "#C0B0A0", fontSize: "9px", fontFamily: "var(--font-inter)" }}>Principal · 83%</span>
                    <span style={{ color: "#9A7228", fontSize: "9px", fontFamily: "var(--font-inter)", fontWeight: 600 }}>Returns · 17%</span>
                  </div>
                </div>

                {/* Detail rows */}
                <div style={{ padding: "clamp(8px,1.5vw,12px) clamp(16px,3vw,22px)" }}>
                  {[
                    { label: "Duration",    value: "12 months"   },
                    { label: "Min. Entry",  value: "₹1 Lakh"    },
                    { label: "Asset Class", value: "Real Estate" },
                  ].map((row, i, arr) => (
                    <div key={row.label} style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "7px 0",
                      borderBottom: i < arr.length - 1 ? "1px solid rgba(160,130,80,0.08)" : "none",
                    }}>
                      <span style={{ color: "#B0A090", fontSize: "clamp(9px,1vw,11px)", fontFamily: "var(--font-inter)" }}>{row.label}</span>
                      <span style={{ color: "#3A3020", fontSize: "clamp(10px,1.1vw,12px)", fontWeight: 600, fontFamily: "var(--font-inter)" }}>{row.value}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div style={{ padding: "0 clamp(16px,3vw,22px) clamp(14px,2vw,20px)" }}>
                  <Link
                    href="/investment-plans"
                    className="flex items-center justify-between w-full group hero-plan-btn"
                    style={{
                      background: "#1C1812",
                      borderRadius: "4px",
                      padding: "clamp(12px,1.5vw,13px) clamp(14px,2vw,18px)",
                      color: "#F2EDE4",
                      fontSize: "clamp(11px,1.1vw,12px)",
                      fontWeight: 600,
                      fontFamily: "var(--font-inter)",
                      letterSpacing: "0.04em",
                      minHeight: "48px",
                      transition: "background 0.2s ease",
                    }}
                  >
                    <span>View All Plans</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <p style={{
                    color: "#C0B0A0",
                    fontSize: "clamp(8px,0.8vw,9px)",
                    fontFamily: "var(--font-inter)",
                    marginTop: "8px",
                    lineHeight: "1.55",
                  }}>
                    *Illustrative only. Past returns are not a guarantee of future performance. As per applicable investment terms.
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
          className="max-w-7xl mx-auto"
          style={{
            paddingTop: "clamp(72px, 11vw, 140px)",
            paddingBottom: "clamp(72px, 11vw, 140px)",
            paddingLeft: "clamp(20px, 5vw, 64px)",
            paddingRight: "clamp(20px, 5vw, 64px)",
          }}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between" style={{ marginBottom: "clamp(40px, 6vw, 80px)" }}>
            <div>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "14px", fontFamily: "var(--font-inter)" }} className="uppercase">
                Investment Models
              </p>
              <h2 className="font-serif" style={{ fontSize: "clamp(30px, 5vw, 64px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700, marginBottom: "clamp(12px, 1.5vw, 0px)" }}>
                Choose your way<br />to invest.
              </h2>
            </div>
            <Link href="/investment-plans" className="inline-flex items-center gap-2 transition-all duration-200 hover:opacity-70 self-start sm:self-auto mt-4 sm:mt-0"
              style={{ color: "#8B7355", fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", fontFamily: "var(--font-inter)", whiteSpace: "nowrap" }}>
              View all plans <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Plans grid — stacks on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

            {/* Featured: Direct Cash */}
            <Link
              href="/investment-plans"
              className="group lg:col-span-2 flex flex-col rounded-2xl overflow-hidden transition-all duration-400"
              style={{
                background: "#141210",
                boxShadow: "0 16px 64px rgba(14,12,10,0.32)",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 80px rgba(14,12,10,0.40)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 64px rgba(14,12,10,0.32)"; }}
            >
              <div style={{ padding: "clamp(22px,4vw,40px) clamp(20px,3.5vw,36px) 0" }}>
                <div className="flex items-start justify-between" style={{ marginBottom: "clamp(18px,2.5vw,32px)" }}>
                  <p style={{ fontFamily: "var(--font-inter)", fontSize: "9px", fontWeight: 700, color: "rgba(201,168,100,0.50)", letterSpacing: "0.30em" }} className="uppercase">
                    Plan 01
                  </p>
                  <span style={{
                    background: "rgba(201,168,100,0.12)", color: "#C9A87A",
                    fontSize: "9px", fontWeight: 700, letterSpacing: "0.18em",
                    padding: "4px 11px", borderRadius: "999px",
                    fontFamily: "var(--font-inter)", border: "1px solid rgba(201,168,100,0.22)",
                  }} className="uppercase">
                    Most Popular
                  </span>
                </div>
                <h3 className="font-serif" style={{ fontSize: "clamp(22px,3vw,36px)", color: "#F5EDD8", lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: 700, marginBottom: "12px" }}>
                  Direct Cash<br />Investment
                </h3>
                <p style={{ color: "rgba(245,237,216,0.50)", fontSize: "clamp(13px,1.2vw,15px)", lineHeight: "1.80", fontFamily: "var(--font-inter)", marginBottom: "clamp(18px,2.5vw,36px)" }}>
                  Monthly payments with structured returns. The most straightforward path to earning 20% p.a.
                </p>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "clamp(12px,1.8vw,24px)", display: "flex", gap: "clamp(14px,2.5vw,32px)", marginBottom: "clamp(14px,2vw,28px)", flexWrap: "wrap", rowGap: "12px" }}>
                  {[
                    { lbl: "Minimum",      val: "₹1 Lakh",  hi: false },
                    { lbl: "Min Duration", val: "12 mo.",   hi: false },
                    { lbl: "Returns",      val: "20% p.a.", hi: true  },
                  ].map(({ lbl, val, hi }) => (
                    <div key={lbl}>
                      <p style={{ color: "rgba(245,237,216,0.35)", fontSize: "10px", letterSpacing: "0.10em", marginBottom: "5px", fontFamily: "var(--font-inter)" }} className="uppercase">{lbl}</p>
                      <p style={{ color: hi ? "#C9A87A" : "#F5EDD8", fontSize: "clamp(13px,1.4vw,16px)", fontWeight: hi ? 700 : 600, fontFamily: "var(--font-inter)" }}>{val}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between" style={{
                padding: "clamp(13px,1.6vw,18px) clamp(20px,3.5vw,36px)",
                borderTop: "1px solid rgba(255,255,255,0.07)",
                background: "rgba(255,255,255,0.02)",
              }}>
                <span style={{ color: "#8B7355", fontSize: "10px", fontWeight: 700, letterSpacing: "0.24em", fontFamily: "var(--font-inter)" }} className="uppercase">Explore Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" style={{ color: "#8B7355" }} aria-hidden="true" />
              </div>
            </Link>

            {/* Other 3 plans */}
            <div className="lg:col-span-3 flex flex-col gap-3 sm:gap-4">
              {[
                { num: "02", name: "EMI Investment",    desc: "Flexible monthly contributions with configurable terms.",         min: "₹1L", dur: "12 months"   },
                { num: "03", name: "50/50 Partnership", desc: "Equal partnership structure with shared project returns.",         min: "₹1L", dur: "Project-based" },
                { num: "04", name: "Profile Investment", desc: "A customised plan designed around your investor profile.",        min: "₹1L", dur: "12 Months"    },
              ].map((p) => (
                <Link
                  key={p.num}
                  href="/investment-plans"
                  className="group flex items-center justify-between rounded-2xl plan-row"
                  style={{ flex: 1, minHeight: "88px" }}
                >
                  <div className="flex items-center gap-4 sm:gap-5 flex-1 min-w-0">
                    <p style={{ fontFamily: "var(--font-inter)", fontSize: "11px", fontWeight: 700, color: "rgba(139,115,85,0.50)", letterSpacing: "0.22em", minWidth: "28px", flexShrink: 0 }} className="uppercase">
                      {p.num}
                    </p>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif" style={{ fontSize: "clamp(15px,1.5vw,20px)", color: "#1A1A1A", letterSpacing: "-0.02em", fontWeight: 700, marginBottom: "3px" }}>
                        {p.name}
                      </h3>
                      <p style={{ color: "#8B8B8B", fontSize: "clamp(11px,1.1vw,13px)", lineHeight: "1.5", fontFamily: "var(--font-inter)" }} className="hidden sm:block">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                  {/* Stats — tablet+ */}
                  <div className="hidden md:flex items-center gap-5 lg:gap-7 ml-4 shrink-0">
                    <div className="text-right">
                      <p style={{ color: "#B0A898", fontSize: "10px", letterSpacing: "0.08em", fontFamily: "var(--font-inter)", marginBottom: "2px" }} className="uppercase">Min</p>
                      <p style={{ color: "#2A2A2A", fontSize: "13px", fontWeight: 600, fontFamily: "var(--font-inter)" }}>{p.min}</p>
                    </div>
                    <div className="text-right">
                      <p style={{ color: "#B0A898", fontSize: "10px", letterSpacing: "0.08em", fontFamily: "var(--font-inter)", marginBottom: "2px" }} className="uppercase">Duration</p>
                      <p style={{ color: "#2A2A2A", fontSize: "13px", fontWeight: 600, fontFamily: "var(--font-inter)" }}>{p.dur}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-3 sm:ml-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" style={{ color: "#C0B08A" }} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          04 · CALCULATOR
      ══════════════════════════════════════════ */}
      <section style={{ background: "#0C0A08" }} className="relative z-10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 68% 50%, rgba(139,115,85,0.08) 0%, transparent 70%)" }} />

        <div className="max-w-7xl mx-auto relative z-10" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">

            {/* LEFT — copy */}
            <div>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "16px", fontFamily: "var(--font-inter)" }} className="uppercase">
                Investment Calculator
              </p>
              <h2 className="font-serif" style={{ fontSize: "clamp(28px, 4.8vw, 60px)", color: "#F5EDD8", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700, marginBottom: "clamp(14px,1.8vw,22px)" }}>
                Know exactly what<br />your money can do.
              </h2>
              <p style={{ color: "rgba(245,237,216,0.50)", fontSize: "clamp(14px,1.3vw,16px)", lineHeight: "1.85", maxWidth: "400px", marginBottom: "clamp(24px,3vw,36px)", fontFamily: "var(--font-inter)" }}>
                Get a full breakdown before you commit. Every figure is transparent — no hidden fees, no surprises.
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "11px", marginBottom: "clamp(24px,3.5vw,40px)" }}>
                {[
                  "Live projections as you type",
                  "Month-by-month return schedule",
                  "Compare all 4 investment plans",
                  "All fees disclosed upfront",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-4" style={{ color: "rgba(245,237,216,0.65)", fontSize: "clamp(13px,1.2vw,14px)", fontFamily: "var(--font-inter)" }}>
                    <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C9A864", flexShrink: 0, opacity: 0.7 }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/calculator" className="inline-flex items-center gap-3 font-semibold rounded-full transition-all duration-300"
                style={{
                  background: "rgba(245,237,216,0.08)",
                  border: "1px solid rgba(245,237,216,0.16)",
                  color: "#F5EDD8",
                  fontSize: "clamp(13px,1.2vw,14px)",
                  padding: "13px 28px",
                  minHeight: "50px",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(245,237,216,0.14)"; (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(245,237,216,0.08)"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
              >
                Open Calculator <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* RIGHT — result card */}
            <div style={{
              background: "#181410",
              border: "1px solid rgba(255,255,255,0.07)",
              borderTop: "1px solid rgba(255,255,255,0.11)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 32px 96px rgba(0,0,0,0.55)",
              width: "100%",
            }}>
              <div style={{ padding: "clamp(15px,2vw,20px) clamp(18px,3vw,28px)", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <div className="flex items-center gap-3">
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#5A8A5A", display: "block", flexShrink: 0 }} />
                  <span style={{ color: "rgba(245,237,216,0.50)", fontSize: "clamp(11px,1.1vw,12px)", fontFamily: "var(--font-inter)", letterSpacing: "0.02em" }}>
                    Direct Cash · 12 Months
                  </span>
                </div>
                <span style={{ background: "rgba(61,90,61,0.18)", color: "#7AB87A", fontSize: "10px", fontWeight: 700, letterSpacing: "0.16em", padding: "4px 11px", borderRadius: "999px", fontFamily: "var(--font-inter)", border: "1px solid rgba(61,90,61,0.30)", whiteSpace: "nowrap" }} className="uppercase">
                  +20% p.a.
                </span>
              </div>
              <div style={{ padding: "clamp(24px,3.5vw,40px) clamp(18px,3vw,28px) clamp(20px,3vw,32px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <p style={{ color: "rgba(201,168,122,0.55)", fontSize: "9px", letterSpacing: "0.30em", fontWeight: 700, fontFamily: "var(--font-inter)", marginBottom: "12px", textTransform: "uppercase" }}>
                  Maturity Value
                </p>
                <p className="font-serif" style={{ fontSize: "clamp(40px,6.5vw,76px)", color: "#F5EDD8", lineHeight: "1", letterSpacing: "-0.05em", fontWeight: 700, marginBottom: "12px", wordBreak: "break-all" }}>
                  ₹14,40,000
                </p>
                <p style={{ color: "#7AB87A", fontSize: "clamp(12px,1.2vw,14px)", fontFamily: "var(--font-inter)", fontWeight: 600 }}>
                  +₹2,40,000 earned on ₹12L invested
                </p>
                <div style={{ marginTop: "clamp(16px,2vw,24px)", height: "3px", borderRadius: "999px", background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "83%", borderRadius: "999px", background: "linear-gradient(to right, #2D4A2D, #7AB87A)" }} />
                </div>
                <div className="flex justify-between" style={{ marginTop: "8px" }}>
                  <span style={{ color: "rgba(245,237,216,0.28)", fontSize: "10px", fontFamily: "var(--font-inter)", letterSpacing: "0.04em" }}>Principal · 83%</span>
                  <span style={{ color: "#7AB87A", fontSize: "10px", fontFamily: "var(--font-inter)", letterSpacing: "0.04em", fontWeight: 600 }}>Returns · 17%</span>
                </div>
              </div>
              <div style={{ padding: "clamp(14px,2vw,22px) clamp(18px,3vw,28px)" }}>
                {[
                  { l: "Investment Amount", v: "₹12,00,000", hi: false },
                  { l: "Duration",          v: "12 Months",  hi: false },
                  { l: "Return Rate",       v: "20% p.a.",   hi: false },
                  { l: "Returns Earned",    v: "₹2,40,000",  hi: true  },
                ].map((r, i) => (
                  <div key={r.l} className="flex items-center justify-between" style={{ padding: "clamp(8px,1vw,11px) 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                    <span style={{ color: "rgba(245,237,216,0.38)", fontSize: "clamp(12px,1.1vw,13px)", fontFamily: "var(--font-inter)" }}>{r.l}</span>
                    <span style={{ color: r.hi ? "#7AB87A" : "rgba(245,237,216,0.82)", fontSize: "clamp(12px,1.1vw,13px)", fontWeight: 600, fontFamily: "var(--font-inter)" }}>{r.v}</span>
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
        <div className="max-w-7xl mx-auto" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between" style={{ marginBottom: "clamp(36px, 5.5vw, 80px)" }}>
            <div>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "14px", fontFamily: "var(--font-inter)" }} className="uppercase">
                Investment Opportunities
              </p>
              <h2 className="font-serif" style={{ fontSize: "clamp(28px, 5vw, 64px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700 }}>
                Curated properties<br />for serious investors.
              </h2>
            </div>
            <Link href="/properties" className="inline-flex items-center gap-2 transition-all duration-200 hover:opacity-70 self-start sm:self-auto shrink-0 mt-4 sm:mt-0"
              style={{ color: "#8B7355", fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", fontFamily: "var(--font-inter)", whiteSpace: "nowrap" }}>
              View all properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

            {/* Featured property */}
            {properties[0] && (
              <Link
                href={`/properties/${properties[0].slug}`}
                className="group lg:col-span-2 flex flex-col rounded-2xl overflow-hidden transition-all duration-400"
                style={{ background: "#141210", boxShadow: "0 16px 64px rgba(14,12,10,0.28)", position: "relative" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 80px rgba(14,12,10,0.38)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 64px rgba(14,12,10,0.28)"; }}
              >
                <div style={{ position: "relative", height: "clamp(180px, 26vw, 240px)", overflow: "hidden", flexShrink: 0 }}>
                  <Image
                    src={properties[0].image}
                    alt={properties[0].name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(14,12,10,0.10) 0%, rgba(14,12,10,0.65) 100%)" }} />
                  <div style={{ position: "absolute", bottom: "14px", left: "clamp(14px,3vw,24px)", right: "clamp(14px,3vw,24px)", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "6px" }}>
                    <span style={{
                      background: properties[0].status === "open" ? "rgba(61,90,61,0.85)" : "rgba(139,107,61,0.85)",
                      color: properties[0].status === "open" ? "#A8D8A8" : "#D8B87A",
                      fontSize: "9px", fontWeight: 700, letterSpacing: "0.20em",
                      padding: "3px 10px", borderRadius: "999px",
                      fontFamily: "var(--font-inter)", backdropFilter: "blur(8px)",
                    }} className="uppercase">
                      {properties[0].status === "open" ? "Open for Investment" : properties[0].status === "coming-soon" ? "Coming Soon" : "Fully Invested"}
                    </span>
                    <span style={{ color: "rgba(245,237,216,0.60)", fontSize: "9px", letterSpacing: "0.18em", fontFamily: "var(--font-inter)", fontWeight: 600 }} className="uppercase">
                      {properties[0].projectType}
                    </span>
                  </div>
                </div>
                <div style={{ padding: "clamp(18px,3vw,26px) clamp(18px,3vw,26px) 0" }}>
                  <h3 className="font-serif" style={{ fontSize: "clamp(18px,2.6vw,26px)", color: "#F5EDD8", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: "1.1", marginBottom: "7px" }}>
                    {properties[0].name}
                  </h3>
                  <div className="flex items-center gap-1.5" style={{ color: "rgba(245,237,216,0.40)", marginBottom: "clamp(14px,2vw,20px)" }}>
                    <MapPin style={{ width: "11px", height: "11px", flexShrink: 0 }} />
                    <span style={{ fontSize: "12px", fontFamily: "var(--font-inter)" }}>{properties[0].location}</span>
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "clamp(14px,2vw,20px)", display: "flex", gap: "clamp(14px,2.5vw,24px)", marginBottom: "clamp(14px,2vw,24px)", flexWrap: "wrap", rowGap: "10px" }}>
                    {[
                      { lbl: "Min. Investment", val: `₹${(properties[0].minInvestment / 100000).toFixed(0)}L`, hi: false },
                      { lbl: "Duration",        val: properties[0].duration, hi: false },
                      { lbl: "Returns",         val: "20% p.a.", hi: true },
                    ].map(({ lbl, val, hi }) => (
                      <div key={lbl}>
                        <p style={{ color: "rgba(245,237,216,0.30)", fontSize: "9px", letterSpacing: "0.12em", fontFamily: "var(--font-inter)", marginBottom: "4px" }} className="uppercase">{lbl}</p>
                        <p style={{ color: hi ? "#C9A87A" : "#F5EDD8", fontSize: "14px", fontWeight: 700, fontFamily: "var(--font-inter)" }}>{val}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between" style={{
                  padding: "clamp(12px,1.8vw,16px) clamp(18px,3vw,26px)",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.02)",
                }}>
                  <span style={{ color: "#8B7355", fontSize: "9px", fontWeight: 700, letterSpacing: "0.24em", fontFamily: "var(--font-inter)" }} className="uppercase">View Opportunity</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" style={{ color: "#8B7355" }} />
                </div>
              </Link>
            )}

            {/* Compact property rows */}
            <div className="lg:col-span-3 flex flex-col gap-3 sm:gap-4">
              {properties.slice(1, 4).map((property) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  className="group flex rounded-2xl property-row overflow-hidden"
                  style={{ flex: 1 }}
                >
                  <div style={{ position: "relative", width: "clamp(80px,18vw,110px)", minHeight: "100%", alignSelf: "stretch", flexShrink: 0, overflow: "hidden" }}>
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 80px, 110px"
                    />
                  </div>
                  <div className="flex items-center justify-between flex-1 py-4 pr-4 pl-3 sm:py-5 sm:pr-5 min-w-0" style={{ gap: "8px" }}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span style={{
                          background: property.status === "open" ? "rgba(61,90,61,0.10)" : property.status === "coming-soon" ? "rgba(139,107,61,0.10)" : "rgba(100,100,100,0.10)",
                          color: property.status === "open" ? "#3D6B3D" : property.status === "coming-soon" ? "#8B6A30" : "#6B6B6B",
                          fontSize: "9px", fontWeight: 700, letterSpacing: "0.16em",
                          padding: "3px 9px", borderRadius: "999px", fontFamily: "var(--font-inter)",
                        }} className="uppercase shrink-0">
                          {property.status === "open" ? "Open" : property.status === "coming-soon" ? "Coming Soon" : "Invested"}
                        </span>
                      </div>
                      <h3 className="font-serif" style={{ fontSize: "clamp(14px,1.5vw,16px)", color: "#1A1A1A", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: "1.2", marginBottom: "3px" }}>
                        {property.name}
                      </h3>
                      <div className="flex items-center gap-1.5" style={{ color: "#9A9A9A" }}>
                        <MapPin style={{ width: "10px", height: "10px", flexShrink: 0 }} />
                        <span style={{ fontSize: "11px", fontFamily: "var(--font-inter)" }}>{property.location}</span>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 lg:gap-6 ml-2 shrink-0">
                      <div className="text-right">
                        <p style={{ color: "#B0A898", fontSize: "9px", letterSpacing: "0.08em", fontFamily: "var(--font-inter)", marginBottom: "2px" }} className="uppercase">Min</p>
                        <p style={{ color: "#1A1A1A", fontSize: "13px", fontWeight: 700, fontFamily: "var(--font-inter)" }}>₹{(property.minInvestment / 100000).toFixed(0)}L</p>
                      </div>
                      <div className="text-right">
                        <p style={{ color: "#B0A898", fontSize: "9px", letterSpacing: "0.08em", fontFamily: "var(--font-inter)", marginBottom: "2px" }} className="uppercase">Duration</p>
                        <p style={{ color: "#1A1A1A", fontSize: "13px", fontWeight: 700, fontFamily: "var(--font-inter)" }}>{property.duration}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 ml-2 sm:ml-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" style={{ color: "#C0B08A" }} />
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
      <section style={{ background: "#0C0A08" }} className="relative z-10 overflow-hidden">
        <div className="absolute inset-0" style={{ opacity: 0.12 }}>
          <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80" alt="" fill className="object-cover object-center" />
        </div>
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(139,115,85,0.10) 0%, transparent 65%)" }} />

        <div className="max-w-7xl mx-auto relative z-10" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            {/* LEFT — image composition */}
            <div className="order-2 lg:order-1 relative">
              <div style={{ borderRadius: "16px", overflow: "hidden", height: "clamp(260px, 42vw, 520px)", position: "relative" }}>
                <Image
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=85"
                  alt="DNA Investment — verified real assets"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(145deg, rgba(12,10,8,0.20) 0%, rgba(12,10,8,0.55) 100%)" }} />
                <div className="absolute" style={{ top: "7%", right: "7%", background: "rgba(14,11,8,0.80)", backdropFilter: "blur(16px)", border: "1px solid rgba(201,168,100,0.22)", borderRadius: "12px", padding: "10px 16px" }}>
                  <p style={{ color: "rgba(245,237,216,0.40)", fontSize: "9px", fontFamily: "var(--font-inter)", letterSpacing: "0.12em", marginBottom: "3px" }} className="uppercase">Target Returns</p>
                  <p className="font-serif" style={{ color: "#C9A87A", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.04em" }}>20% p.a.</p>
                </div>
                <div className="absolute" style={{ bottom: "7%", left: "7%", background: "rgba(14,11,8,0.80)", backdropFilter: "blur(16px)", border: "1px solid rgba(90,138,90,0.22)", borderRadius: "12px", padding: "10px 16px" }}>
                  <p style={{ color: "rgba(245,237,216,0.40)", fontSize: "9px", fontFamily: "var(--font-inter)", letterSpacing: "0.12em", marginBottom: "3px" }} className="uppercase">Assets Deployed</p>
                  <p className="font-serif" style={{ color: "#F5EDD8", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.04em" }}>₹50 Cr+</p>
                </div>
              </div>
            </div>

            {/* RIGHT — content */}
            <div className="order-1 lg:order-2">
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "16px", fontFamily: "var(--font-inter)" }} className="uppercase">Why DNA Investment</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(26px, 4.5vw, 56px)", color: "#F5EDD8", letterSpacing: "-0.04em", lineHeight: "1.05", fontWeight: 700, marginBottom: "18px" }}>
                Built for serious<br />investors.
              </h2>
              <p style={{ color: "rgba(245,237,216,0.50)", fontSize: "clamp(14px,1.3vw,16px)", lineHeight: "1.85", maxWidth: "420px", marginBottom: "clamp(24px,3.5vw,40px)", fontFamily: "var(--font-inter)" }}>
                Three core pillars that make DNA Investment different from every other platform in the market.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(14px,2vw,20px)", marginBottom: "clamp(20px,3vw,36px)" }}>
                {[
                  { Icon: Shield, title: "Real Assets",         desc: "Every rupee tied to a verified, physically existing real-estate property. Documented and legal." },
                  { Icon: Eye,    title: "Full Transparency",   desc: "Every fee, return, and exit term shown before you sign. No fine print. No surprises." },
                  { Icon: Cpu,    title: "Technology-Backed",   desc: "End-to-end digital onboarding, document management, and real-time investment tracking." },
                  { Icon: Users,  title: "Investor Visibility", desc: "Track your investment status, payments, and documentation at any time." },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 items-start">
                    <div className="shrink-0" style={{ width: "36px", height: "36px", background: "rgba(201,168,100,0.08)", border: "1px solid rgba(201,168,100,0.18)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                      <Icon style={{ color: "#C9A87A", width: "15px", height: "15px" }} />
                    </div>
                    <div>
                      <h4 style={{ color: "#F5EDD8", fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 600, marginBottom: "3px", fontFamily: "var(--font-inter)", letterSpacing: "-0.01em" }}>{title}</h4>
                      <p style={{ color: "rgba(245,237,216,0.45)", fontSize: "clamp(12px,1.1vw,13px)", lineHeight: "1.75", fontFamily: "var(--font-inter)" }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", paddingTop: "clamp(14px,2vw,24px)", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                {[
                  { Icon: FileText, label: "Structured Process" },
                  { Icon: Lock,     label: "Legally Protected"  },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-2.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "999px", padding: "7px 14px" }}>
                    <Icon style={{ width: "12px", height: "12px", color: "#8B7355" }} />
                    <span style={{ color: "rgba(245,237,216,0.55)", fontSize: "12px", fontFamily: "var(--font-inter)", fontWeight: 500 }}>{label}</span>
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
        <div className="max-w-7xl mx-auto" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">
            <div>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "16px", fontFamily: "var(--font-inter)" }} className="uppercase">Investor Dashboard</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(26px, 4.5vw, 56px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.05", fontWeight: 700, marginBottom: "18px" }}>
                Your money,<br />always visible.
              </h2>
              <p style={{ color: "#6A6055", fontSize: "clamp(14px,1.3vw,16px)", lineHeight: "1.85", maxWidth: "400px", marginBottom: "clamp(22px,3vw,36px)", fontFamily: "var(--font-inter)" }}>
                See exactly where your capital is allocated, track each payment, and access your documents — all in one place.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { Icon: TrendingUp, label: "Investment Information", desc: "Live plan details and projected returns"  },
                  { Icon: FileText,   label: "Payment Schedule",       desc: "Upcoming and past disbursements"          },
                  { Icon: Shield,     label: "Documents",              desc: "Agreements and legal confirmations"       },
                  { Icon: Eye,        label: "Investment Status",      desc: "Active, pending, or completed"            },
                ].map(({ Icon, label, desc }) => (
                  <div key={label} className="flex items-center gap-3 sm:gap-4" style={{ padding: "clamp(11px,1.6vw,14px) clamp(13px,1.8vw,16px)", background: "#F8F4ED", borderRadius: "12px", border: "1px solid #EDE6DC" }}>
                    <div style={{ width: "32px", height: "32px", background: "#FFFFFF", borderRadius: "8px", border: "1px solid #E0D8CC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon style={{ width: "14px", height: "14px", color: "#8B7355" }} />
                    </div>
                    <div>
                      <p style={{ color: "#1A1A1A", fontSize: "clamp(13px,1.2vw,14px)", fontWeight: 600, fontFamily: "var(--font-inter)", marginBottom: "1px" }}>{label}</p>
                      <p style={{ color: "#9A9A9A", fontSize: "clamp(11px,1vw,12px)", fontFamily: "var(--font-inter)" }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard preview */}
            <div>
              <div style={{ background: "#141210", borderRadius: "18px", overflow: "hidden", boxShadow: "0 24px 80px rgba(20,18,16,0.20)" }}>
                <div style={{ padding: "clamp(16px,2.2vw,22px) clamp(18px,2.8vw,24px)", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <p style={{ color: "rgba(245,237,216,0.38)", fontSize: "10px", fontFamily: "var(--font-inter)", letterSpacing: "0.10em", marginBottom: "3px", textTransform: "uppercase" }}>Portfolio</p>
                    <p className="font-serif" style={{ color: "#F5EDD8", fontSize: "clamp(15px,1.8vw,19px)", fontWeight: 700, letterSpacing: "-0.03em" }}>My Investments</p>
                  </div>
                  <span style={{ background: "rgba(90,138,90,0.18)", color: "#7AB87A", fontSize: "9px", fontWeight: 700, letterSpacing: "0.18em", padding: "4px 11px", borderRadius: "999px", fontFamily: "var(--font-inter)", border: "1px solid rgba(90,138,90,0.28)", whiteSpace: "nowrap" }} className="uppercase">Active</span>
                </div>
                <div style={{ padding: "6px 0" }}>
                  {[
                    { plan: "Direct Cash Investment", amount: "₹5,00,000", returns: "+1 Lakh",   pct: 60 },
                    { plan: "EMI Investment",          amount: "₹2,00,000", returns: "+₹22,000", pct: 35 },
                  ].map((row, i) => (
                    <div key={row.plan} style={{ padding: "clamp(13px,1.8vw,16px) clamp(18px,2.8vw,24px)", borderBottom: i < 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                      <div className="flex items-center justify-between" style={{ marginBottom: "9px", gap: "8px" }}>
                        <div className="min-w-0 flex-1">
                          <p style={{ color: "rgba(245,237,216,0.85)", fontSize: "clamp(12px,1.2vw,13px)", fontWeight: 600, fontFamily: "var(--font-inter)", marginBottom: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.plan}</p>
                          <p style={{ color: "rgba(245,237,216,0.30)", fontSize: "11px", fontFamily: "var(--font-inter)" }}>{row.amount} invested</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p style={{ color: "#7AB87A", fontSize: "clamp(12px,1.2vw,14px)", fontWeight: 700, fontFamily: "var(--font-inter)" }}>{row.returns}</p>
                          <p style={{ color: "rgba(245,237,216,0.28)", fontSize: "10px", fontFamily: "var(--font-inter)" }}>earned so far</p>
                        </div>
                      </div>
                      <div style={{ height: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "999px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${row.pct}%`, background: "linear-gradient(to right, #2D4A2D, #7AB87A)", borderRadius: "999px" }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: "clamp(14px,1.8vw,18px) clamp(18px,2.8vw,24px)", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                  <div>
                    <p style={{ color: "rgba(245,237,216,0.35)", fontSize: "10px", fontFamily: "var(--font-inter)", marginBottom: "3px" }}>Total Deployed</p>
                    <p className="font-serif" style={{ color: "#F5EDD8", fontSize: "clamp(15px,1.8vw,19px)", fontWeight: 700, letterSpacing: "-0.03em" }}>₹7,00,000</p>
                  </div>
                  <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full transition-all duration-200 hover:opacity-80"
                    style={{ background: "rgba(201,168,100,0.12)", border: "1px solid rgba(201,168,100,0.22)", color: "#C9A87A", fontSize: "12px", fontWeight: 600, padding: "8px 15px", fontFamily: "var(--font-inter)", whiteSpace: "nowrap" }}>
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
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, #D4CFC4 20%, #D4CFC4 80%, transparent)" }} />
        <div className="max-w-7xl mx-auto" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <div className="text-center" style={{ marginBottom: "clamp(44px, 7vw, 88px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "14px", fontFamily: "var(--font-inter)" }} className="uppercase">How It Works</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(26px, 4.2vw, 52px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.1", fontWeight: 700 }}>
              Your journey to wealth.
            </h2>
          </div>

          <div className="relative">
            {/* Desktop: horizontal line */}
            <div className="hidden lg:block absolute top-[22px] left-0 right-0" style={{ height: "1px", background: "linear-gradient(to right, transparent, #D4CFC4 8%, #D4CFC4 92%, transparent)" }} aria-hidden="true" />
            {/* Mobile: vertical line */}
            <div className="lg:hidden absolute left-[21px] top-0 bottom-0" style={{ width: "1px", background: "linear-gradient(to bottom, transparent, #D4CFC4 5%, #D4CFC4 95%, transparent)" }} aria-hidden="true" />

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 sm:gap-8 lg:gap-6">
              {[
                { num: "01", title: "Discover",       desc: "Browse investment plans and property opportunities." },
                { num: "02", title: "Understand",     desc: "Read full plan details, terms, and projected returns." },
                { num: "03", title: "Calculate",      desc: "Use our calculator to model your expected returns." },
                { num: "04", title: "Apply & Invest", desc: "Complete onboarding and fund your investment digitally." },
                { num: "05", title: "Track",          desc: "Monitor payments, documents and status on your dashboard." },
              ].map(({ num, title, desc }, idx, arr) => (
                <li key={num} className="relative flex lg:block items-start gap-5 lg:gap-0" style={{ paddingBottom: idx < arr.length - 1 ? "clamp(24px,3.5vw,36px)" : "0" }}>
                  <div className="journey-step-number flex-shrink-0 lg:mb-6" aria-hidden="true">{num}</div>
                  <div className="flex-1 pt-2 lg:pt-0">
                    <h3 className="font-serif" style={{ fontSize: "clamp(15px,1.4vw,18px)", color: "#1A1A1A", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "6px" }}>{title}</h3>
                    <p style={{ color: "#8A8078", fontSize: "clamp(12px,1.1vw,13px)", lineHeight: "1.80", fontFamily: "var(--font-inter)" }}>{desc}</p>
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
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, #D4CFC4 20%, #D4CFC4 80%, transparent)" }} />
        <div className="max-w-7xl mx-auto" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">
            <div>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.34em", fontWeight: 700, marginBottom: "16px", fontFamily: "var(--font-inter)" }} className="uppercase">Financial Partner</p>
              <p style={{ color: "#B0A898", fontSize: "clamp(13px,1.3vw,15px)", marginBottom: "5px", fontFamily: "var(--font-inter)" }}>Powered by</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(26px, 4.8vw, 60px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700, marginBottom: "20px" }}>DNA Finserv.</h2>
              <p style={{ color: "#6A6055", fontSize: "clamp(14px,1.3vw,16px)", lineHeight: "1.85", maxWidth: "420px", marginBottom: "32px", fontFamily: "var(--font-inter)" }}>
                DNA Investment is backed by DNA Finserv, our registered financial partner ensuring all investments are structured under proper regulatory frameworks.
              </p>
              <Link href="/dna-finserv" className="inline-flex items-center gap-2 transition-all duration-200 hover:opacity-70"
                style={{ color: "#8B7355", fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", fontFamily: "var(--font-inter)" }}>
                Learn about DNA Finserv <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div>
              <div style={{ background: "#141210", borderRadius: "18px", overflow: "hidden", boxShadow: "0 24px 80px rgba(20,18,16,0.20)" }}>
                <div style={{ padding: "clamp(20px,3vw,28px) clamp(20px,3vw,28px) clamp(16px,2.5vw,24px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="flex items-center gap-4">
                    <div style={{ width: "50px", height: "50px", background: "linear-gradient(135deg, #8B7355, #A68B68)", borderRadius: "13px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-serif" style={{ color: "#F5EDD8", fontSize: "clamp(17px,1.9vw,20px)", fontWeight: 700, letterSpacing: "-0.03em" }}>DNA Finserv</h3>
                      <p style={{ color: "rgba(245,237,216,0.38)", fontSize: "9px", letterSpacing: "0.22em", fontFamily: "var(--font-inter)", fontWeight: 600, textTransform: "uppercase" }}>Registered Financial Partner</p>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "clamp(18px,2.5vw,26px) clamp(20px,3vw,28px)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[
                      "SEBI registered investment advisor",
                      "Compliant with RBI guidelines",
                      "Regular audits and disclosures",
                      "Transparent fee structure",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div style={{ width: "20px", height: "20px", background: "rgba(61,90,61,0.18)", borderRadius: "50%", border: "1px solid rgba(61,90,61,0.32)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <CheckCircle style={{ width: "11px", height: "11px", color: "#7AB87A" }} />
                        </div>
                        <span style={{ color: "rgba(245,237,216,0.70)", fontSize: "clamp(13px,1.2vw,14px)", fontFamily: "var(--font-inter)" }}>{item}</span>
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
      <section className="relative overflow-hidden z-10" style={{ minHeight: "clamp(440px, 65vh, 860px)", display: "flex", alignItems: "center" }}>
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85"
            alt="Start building wealth"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(170deg, rgba(8,6,4,0.84) 0%, rgba(8,6,4,0.72) 50%, rgba(8,6,4,0.88) 100%)" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 50% at 50% 60%, rgba(160,120,48,0.12) 0%, transparent 70%)" }} />

        <div className="relative z-10 w-full max-w-5xl mx-auto text-center" style={{
          paddingTop: "clamp(64px, 10vw, 140px)",
          paddingBottom: "clamp(64px, 10vw, 140px)",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
        }}>
          <p style={{ color: "rgba(201,168,100,0.65)", fontSize: "10px", letterSpacing: "0.38em", fontWeight: 700, marginBottom: "clamp(16px,2.5vw,24px)", fontFamily: "var(--font-inter)" }} className="uppercase">
            Get Started Today
          </p>
          <h2 className="font-serif" style={{ fontSize: "clamp(34px, 7.5vw, 90px)", letterSpacing: "-0.05em", lineHeight: "1.0", fontWeight: 300, color: "#F5EDD8", margin: 0 }}>
            Start building wealth
          </h2>
          <h2 className="font-serif" style={{ fontSize: "clamp(34px, 7.5vw, 90px)", letterSpacing: "-0.05em", lineHeight: "1.0", fontWeight: 700, marginBottom: "clamp(14px,2vw,28px)" }}>
            <em style={{ fontStyle: "italic", color: "#C9A87A" }}>with real estate.</em>
          </h2>
          <p style={{ color: "rgba(245,237,216,0.52)", fontSize: "clamp(14px, 1.4vw, 17px)", lineHeight: "1.85", maxWidth: "480px", margin: "0 auto clamp(28px,4vw,48px)", fontFamily: "var(--font-inter)" }}>
            Four investment plans. Verified real assets. Returns up to 20%&nbsp;p.a. Starting from 1 Lakh — fully documented and transparent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/investment-plans"
              className="inline-flex items-center justify-center gap-3 font-semibold rounded-full transition-all duration-300 w-full sm:w-auto"
              style={{
                background: "linear-gradient(135deg, #C9A864, #A07830)",
                color: "#0A0805",
                fontSize: "clamp(14px,1.3vw,15px)",
                padding: "clamp(14px,1.7vw,16px) clamp(28px,3.5vw,36px)",
                boxShadow: "0 8px 36px rgba(201,168,100,0.40)",
                fontWeight: 700,
                minHeight: "52px",
                maxWidth: "280px",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 48px rgba(201,168,100,0.55)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 36px rgba(201,168,100,0.40)"; }}
            >
              Explore Investment Plans <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center gap-3 font-medium rounded-full border transition-all duration-300 w-full sm:w-auto"
              style={{
                borderColor: "rgba(245,237,216,0.22)",
                color: "rgba(245,237,216,0.75)",
                fontSize: "clamp(14px,1.3vw,15px)",
                padding: "clamp(14px,1.7vw,16px) clamp(28px,3.5vw,36px)",
                minHeight: "52px",
                maxWidth: "220px",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,237,216,0.40)"; (e.currentTarget as HTMLElement).style.background = "rgba(245,237,216,0.06)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,237,216,0.22)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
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
