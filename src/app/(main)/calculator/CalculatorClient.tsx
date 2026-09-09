"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, TrendingUp, Shield, ArrowRight, BarChart3 } from "lucide-react";
import {
  calculateInvestment,
  formatCurrency,
  generateMonthlyBreakdown,
} from "@/services/calculator";
import type { CalculatorInput, CalculatorResult } from "@/types";

const F = "var(--font-inter)";

export default function CalculatorClient() {
  const [input, setInput] = useState<CalculatorInput>({
    totalInvestment: 1200000,
    monthlyContribution: 100000,
    duration: 12,
    plan: "direct-cash",
    annualReturn: 20,
  });
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => setResult(calculateInvestment(input));
  const handleInputChange = (field: keyof CalculatorInput, value: number | string) =>
    setInput((prev) => ({
      ...prev,
      [field]: typeof value === "number" ? value : parseFloat(value) || 0,
    }));

  const breakdown = result ? generateMonthlyBreakdown(input) : [];

  /* Shared input style — large tap targets, iOS zoom-safe */
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid #D4CFC4",
    background: "#FFFFFF",
    color: "#1A1A1A",
    fontSize: "16px",          /* iOS zoom prevention */
    fontFamily: F,
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#7A7A7A",
    marginBottom: "8px",
    fontFamily: F,
  };

  return (
    <main style={{ background: "#F8F4ED", color: "#1A1A1A" }}>

      {/* ── HERO ── */}
      <section
        style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)",
        }} />
        <div
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10"
          style={{ paddingTop: "clamp(96px,15vh,136px)", paddingBottom: "clamp(48px,6vw,80px)" }}
        >
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">
            Returns Calculator
          </p>
          <h1 className="font-serif" style={{ fontSize: "clamp(30px,5vw,68px)", color: "#F8F4ED", letterSpacing: "-0.03em", lineHeight: "1.05", fontWeight: 700, marginBottom: "14px" }}>
            Know Exactly What<br />
            <span style={{ color: "#C9A87A", fontStyle: "italic" }}>Your Money Can Do.</span>
          </h1>
          <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px,1.2vw,17px)", maxWidth: "500px", lineHeight: "1.7", fontFamily: F }}>
            Calculate potential returns with full transparency before you commit. Every figure is clear — no hidden fees, no surprises.
          </p>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* ── CALCULATOR ── */}
      <section style={{ paddingTop: "clamp(48px,8vw,96px)", paddingBottom: "clamp(48px,8vw,96px)" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start">

            {/* ── INPUT CARD ── */}
            <div style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "1px solid #E8E0D4",
              padding: "clamp(24px,4vw,40px)",
              boxShadow: "0 8px 40px rgba(26,26,26,0.07)",
            }}>
              {/* Card header */}
              <div className="flex items-center gap-4" style={{ marginBottom: "clamp(24px,3.5vw,36px)" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.20)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Calculator style={{ width: "22px", height: "22px", color: "#8B7355" }} />
                </div>
                <div>
                  <h2 className="font-serif" style={{ fontSize: "clamp(18px,2vw,22px)", color: "#1A1A1A", fontWeight: 700, letterSpacing: "-0.02em" }}>
                    Investment Details
                  </h2>
                  <p style={{ color: "#9A9A9A", fontSize: "13px", fontFamily: F }}>Enter your parameters</p>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(18px,2.5vw,24px)" }}>

                {/* Total Investment */}
                <div>
                  <label htmlFor="totalInvestment" style={labelStyle}>Total Investment Amount (₹)</label>
                  <input
                    id="totalInvestment"
                    type="number"
                    inputMode="numeric"
                    value={input.totalInvestment}
                    onChange={e => handleInputChange("totalInvestment", e.target.value)}
                    style={inputStyle}
                    placeholder="1200000"
                    min="0"
                    onFocus={e => { e.currentTarget.style.borderColor = "#8B7355"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#D4CFC4"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Monthly Contribution */}
                <div>
                  <label htmlFor="monthlyContribution" style={labelStyle}>Monthly Contribution (₹)</label>
                  <input
                    id="monthlyContribution"
                    type="number"
                    inputMode="numeric"
                    value={input.monthlyContribution}
                    onChange={e => handleInputChange("monthlyContribution", e.target.value)}
                    style={inputStyle}
                    placeholder="100000"
                    min="0"
                    onFocus={e => { e.currentTarget.style.borderColor = "#8B7355"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#D4CFC4"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Duration */}
                <div>
                  <label htmlFor="duration" style={labelStyle}>Duration (Months)</label>
                  <input
                    id="duration"
                    type="number"
                    inputMode="numeric"
                    value={input.duration}
                    onChange={e => handleInputChange("duration", e.target.value)}
                    style={inputStyle}
                    placeholder="12"
                    min="1"
                    max="120"
                    onFocus={e => { e.currentTarget.style.borderColor = "#8B7355"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#D4CFC4"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Annual Return */}
                <div>
                  <label htmlFor="annualReturn" style={labelStyle}>Annual Return Rate (%)</label>
                  <input
                    id="annualReturn"
                    type="number"
                    inputMode="decimal"
                    value={input.annualReturn}
                    onChange={e => handleInputChange("annualReturn", e.target.value)}
                    style={inputStyle}
                    placeholder="20"
                    min="0"
                    max="100"
                    onFocus={e => { e.currentTarget.style.borderColor = "#8B7355"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#D4CFC4"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                  <p style={{ color: "#9A9A9A", fontSize: "12px", fontFamily: F, marginTop: "6px" }}>
                    As per applicable investment terms
                  </p>
                </div>

                {/* Plan select */}
                <div>
                  <label htmlFor="plan" style={labelStyle}>Investment Plan</label>
                  <select
                    id="plan"
                    value={input.plan}
                    onChange={e => handleInputChange("plan", e.target.value)}
                    style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
                    onFocus={e => { e.currentTarget.style.borderColor = "#8B7355"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.12)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "#D4CFC4"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <option value="direct-cash">Direct Cash Investment</option>
                    <option value="emi-investment">EMI Investment</option>
                    <option value="partnership">50/50 Partnership</option>
                    <option value="profile">Profile Investment</option>
                  </select>
                </div>

                {/* Calculate button */}
                <button
                  type="button"
                  onClick={handleCalculate}
                  style={{
                    width: "100%",
                    background: "linear-gradient(135deg, #8B7355, #A68B68)",
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontWeight: 700,
                    fontFamily: F,
                    padding: "16px 24px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    minHeight: "56px",
                    boxShadow: "0 6px 28px rgba(139,115,85,0.30)",
                    transition: "opacity 0.2s ease, transform 0.2s ease",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "scale(1.01)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                >
                  <BarChart3 style={{ width: "20px", height: "20px" }} aria-hidden="true" />
                  Calculate Returns
                </button>
              </div>
            </div>

            {/* ── RESULTS PANEL ── */}
            <div>
              {result ? (
                <div style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1px solid #E8E0D4",
                  overflow: "hidden",
                  boxShadow: "0 8px 40px rgba(26,26,26,0.07)",
                }}>
                  {/* Results header */}
                  <div style={{ padding: "clamp(20px,3vw,28px) clamp(20px,3.5vw,32px)", borderBottom: "1px solid #E8E0D4", display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.20)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <TrendingUp style={{ width: "22px", height: "22px", color: "#8B7355" }} />
                    </div>
                    <div>
                      <h2 className="font-serif" style={{ fontSize: "clamp(18px,2vw,22px)", color: "#1A1A1A", fontWeight: 700, letterSpacing: "-0.02em" }}>
                        Investment Results
                      </h2>
                      <p style={{ color: "#9A9A9A", fontSize: "13px", fontFamily: F }}>Based on your inputs</p>
                    </div>
                  </div>

                  {/* Illustrative total — hero number */}
                  <div style={{ padding: "clamp(24px,3.5vw,36px) clamp(20px,3.5vw,32px)", background: "#141210", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <p style={{ color: "rgba(201,168,122,0.55)", fontSize: "9px", letterSpacing: "0.30em", fontWeight: 700, fontFamily: F, marginBottom: "10px", textTransform: "uppercase" }}>
                      Illustrative Total Value
                    </p>
                    <p className="font-serif" style={{ fontSize: "clamp(40px,7vw,72px)", color: "#F5EDD8", lineHeight: "1", letterSpacing: "-0.05em", fontWeight: 700, marginBottom: "10px", wordBreak: "break-all" }}>
                      {formatCurrency(result.totalValue)}
                    </p>
                    <p style={{ color: "#7AB87A", fontSize: "clamp(12px,1.2vw,14px)", fontFamily: F, fontWeight: 600 }}>
                      +{formatCurrency(result.returnAmount)} illustrative return
                    </p>
                    {/* Progress bar */}
                    <div style={{ marginTop: "clamp(16px,2.5vw,20px)", height: "3px", background: "rgba(255,255,255,0.07)", borderRadius: "999px", overflow: "hidden" }}>
                      <div style={{
                        height: "100%",
                        width: `${Math.round((input.totalInvestment / result.totalValue) * 100)}%`,
                        background: "linear-gradient(to right, #2D4A2D, #7AB87A)",
                        borderRadius: "999px",
                      }} />
                    </div>
                    <div className="flex justify-between" style={{ marginTop: "6px" }}>
                      <span style={{ color: "rgba(245,237,216,0.35)", fontSize: "10px", fontFamily: F }}>
                        Principal · {Math.round((input.totalInvestment / result.totalValue) * 100)}%
                      </span>
                      <span style={{ color: "#7AB87A", fontSize: "10px", fontFamily: F, fontWeight: 600 }}>
                        Returns · {Math.round((result.returnAmount / result.totalValue) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Key stat grid */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4" style={{ padding: "clamp(18px,2.5vw,24px) clamp(20px,3.5vw,32px)" }}>
                    <div style={{ background: "#F8F4ED", borderRadius: "14px", padding: "clamp(16px,2.2vw,20px)", border: "1px solid #E8E0D4" }}>
                      <p style={{ color: "#9A9A9A", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: F, marginBottom: "6px" }}>
                        Total Investment
                      </p>
                      <p className="font-serif" style={{ fontSize: "clamp(18px,2.2vw,24px)", fontWeight: 700, color: "#1A1A1A", letterSpacing: "-0.03em", wordBreak: "break-all" }}>
                        {formatCurrency(input.totalInvestment)}
                      </p>
                    </div>
                    <div style={{ background: "rgba(139,115,85,0.06)", borderRadius: "14px", padding: "clamp(16px,2.2vw,20px)", border: "1px solid rgba(139,115,85,0.14)" }}>
                      <p style={{ color: "#9A9A9A", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: F, marginBottom: "6px" }}>
                        Illustrative Return
                      </p>
                      <p className="font-serif" style={{ fontSize: "clamp(18px,2.2vw,24px)", fontWeight: 700, color: "#8B7355", letterSpacing: "-0.03em", wordBreak: "break-all" }}>
                        {formatCurrency(result.returnAmount)}
                      </p>
                    </div>
                  </div>

                  {/* Monthly breakdown */}
                  <div style={{ padding: "0 clamp(20px,3.5vw,32px) clamp(18px,2.5vw,24px)", borderTop: "1px solid #E8E0D4", paddingTop: "clamp(18px,2.5vw,24px)" }}>
                    <h3 style={{ fontWeight: 700, color: "#1A1A1A", marginBottom: "14px", fontSize: "14px", fontFamily: F }}>
                      Monthly Breakdown
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                      {breakdown.slice(0, 6).map((m) => (
                        <div key={m.month} className="flex items-center justify-between" style={{ padding: "10px 0", borderBottom: "1px solid rgba(232,224,212,0.50)" }}>
                          <span style={{ color: "#9A9A9A", fontSize: "12px", fontFamily: F, width: "clamp(52px,14vw,68px)", flexShrink: 0 }}>
                            Month {m.month}
                          </span>
                          <div style={{ flex: 1, marginLeft: "8px", marginRight: "8px", minWidth: 0 }}>
                            <div style={{ height: "6px", background: "#E8E0D4", borderRadius: "999px", overflow: "hidden" }}>
                              <div
                                style={{
                                  height: "100%",
                                  width: `${Math.min(100, ((m.contribution / input.totalInvestment) * 100)).toFixed(1)}%`,
                                  background: "linear-gradient(to right, rgba(139,115,85,0.4), #8B7355)",
                                  borderRadius: "999px",
                                  transition: "width 0.5s ease",
                                }}
                              />
                            </div>
                          </div>
                          <span style={{ fontWeight: 600, color: "#1A1A1A", fontSize: "13px", fontFamily: F, textAlign: "right", flexShrink: 0 }}>
                            {formatCurrency(m.contribution)}
                          </span>
                        </div>
                      ))}
                    </div>
                    {breakdown.length > 6 && (
                      <p style={{ color: "#9A9A9A", fontSize: "12px", fontFamily: F, marginTop: "10px", textAlign: "center" }}>
                        +{breakdown.length - 6} more months
                      </p>
                    )}
                  </div>

                  {/* CTA */}
                  <div style={{ padding: "clamp(16px,2.2vw,20px) clamp(20px,3.5vw,32px)", borderTop: "1px solid #E8E0D4" }}>
                    <Link
                      href="/investment-plans"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        width: "100%",
                        padding: "14px 24px",
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #8B7355, #A68B68)",
                        color: "#FFFFFF",
                        fontWeight: 700,
                        fontSize: "14px",
                        fontFamily: F,
                        textDecoration: "none",
                        minHeight: "52px",
                        boxShadow: "0 4px 20px rgba(139,115,85,0.25)",
                        transition: "opacity 0.2s ease",
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                    >
                      View Investment Plans <ArrowRight style={{ width: "16px", height: "16px" }} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                /* Empty state */
                <div style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1px solid #E8E0D4",
                  padding: "clamp(48px,8vw,80px) clamp(24px,5vw,48px)",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "420px",
                  boxShadow: "0 4px 20px rgba(26,26,26,0.05)",
                }}>
                  <div style={{ width: "72px", height: "72px", borderRadius: "18px", background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                    <Calculator style={{ width: "32px", height: "32px", color: "#8B7355" }} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: "clamp(20px,2.2vw,24px)", fontWeight: 700, color: "#1A1A1A", marginBottom: "10px", letterSpacing: "-0.02em" }}>
                    Enter Investment Details
                  </h3>
                  <p style={{ color: "#9A9A9A", fontSize: "clamp(13px,1.2vw,15px)", fontFamily: F, maxWidth: "280px", lineHeight: "1.65" }}>
                    Fill in the form and click Calculate Returns to see your investment potential.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER ── */}
      <section style={{ background: "#F0EBE2", borderTop: "1px solid #E8E0D4", paddingTop: "clamp(36px,5vw,56px)", paddingBottom: "clamp(36px,5vw,56px)" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto" style={{ background: "#FFFFFF", borderRadius: "16px", border: "1px solid #E8E0D4", padding: "clamp(22px,3.5vw,36px)", boxShadow: "0 2px 16px rgba(26,26,26,0.05)" }}>
            <div className="flex items-center gap-3" style={{ marginBottom: "16px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(139,115,85,0.10)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Shield style={{ width: "18px", height: "18px", color: "#8B7355" }} aria-hidden="true" />
              </div>
              <h3 style={{ fontFamily: F, fontWeight: 700, color: "#1A1A1A", fontSize: "clamp(14px,1.3vw,16px)" }}>
                Important Disclaimer
              </h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { title: "Illustrative Calculation", body: "Results are for illustration only. Actual returns may vary per applicable investment terms." },
                { title: "Not Guaranteed",            body: "Returns are not guaranteed unless explicitly stated in legally binding documentation." },
                { title: "Professional Advice",       body: "Please consult a qualified financial advisor before making any investment decisions." },
              ].map(({ title, body }) => (
                <p key={title} style={{ color: "#6A6A6A", fontSize: "clamp(13px,1.1vw,14px)", fontFamily: F, lineHeight: "1.65" }}>
                  <span style={{ fontWeight: 700, color: "#1A1A1A" }}>{title}: </span>{body}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 text-center relative z-10" style={{ paddingTop: "clamp(64px,10vw,120px)", paddingBottom: "clamp(64px,10vw,120px)" }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(26px,4.5vw,58px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.05", marginBottom: "16px" }}>
            Ready to Start Your<br />Investment Journey?
          </h2>
          <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "clamp(14px,1.3vw,17px)", marginBottom: "36px", fontFamily: F, maxWidth: "440px", margin: "0 auto 36px", lineHeight: "1.7" }}>
            Explore our investment plans or find the perfect property opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/investment-plans"
              className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 w-full sm:w-auto"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F, boxShadow: "0 6px 28px rgba(139,115,85,0.30)", minHeight: "52px", maxWidth: "240px" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              Explore Investment Plans <ArrowRight style={{ width: "16px", height: "16px" }} />
            </Link>
            <Link href="/properties"
              className="inline-flex items-center justify-center gap-2 font-medium rounded-full border transition-all duration-300 w-full sm:w-auto"
              style={{ borderColor: "rgba(248,244,237,0.22)", color: "rgba(248,244,237,0.80)", fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F, minHeight: "52px", maxWidth: "200px" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(248,244,237,0.06)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(248,244,237,0.38)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(248,244,237,0.22)"; }}
            >
              View Properties
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
