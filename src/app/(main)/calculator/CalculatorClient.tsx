"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  TrendingUp,
  Shield,
  ArrowRight,
  BarChart3,
} from "lucide-react";
import {
  calculateInvestment,
  formatCurrency,
  generateMonthlyBreakdown,
} from "@/services/calculator";
import type { CalculatorInput, CalculatorResult } from "@/types";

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
  const handleInputChange = (
    field: keyof CalculatorInput,
    value: number | string
  ) =>
    setInput((prev) => ({
      ...prev,
      [field]: typeof value === "number" ? value : parseFloat(value) || 0,
    }));

  const breakdown = result ? generateMonthlyBreakdown(input) : [];

  const inputCls =
    "w-full px-4 py-3 sm:px-5 sm:py-4 rounded-xl border border-border bg-white text-text-dark focus:outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20 transition-all duration-200 text-sm";

  return (
    <main className="bg-ivory text-text-dark">
      {/* Hero */}
      <section className="bg-obsidian relative overflow-hidden" style={{ paddingTop: "clamp(100px,16vh,140px)", paddingBottom: "clamp(48px,6vw,80px)" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle at top right, rgba(201,164,92,.1) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16 relative z-10">
          <p className="text-champagne text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Returns Calculator
          </p>
          <h1
            className="font-serif font-bold leading-tight text-white mb-4"
            style={{ fontSize: "clamp(1.75rem,5vw,4rem)" }}
          >
            See Your Investment Potential
          </h1>
          <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Calculate your potential returns with full transparency before you
            commit. Explore different investment scenarios.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-32 border-t border-stone bg-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            {/* Input card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-deep">
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-champagne" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-text-dark">
                    Investment Details
                  </h2>
                  <p className="text-text-muted text-xs sm:text-sm">
                    Enter your investment parameters
                  </p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div>
                  <label
                    htmlFor="totalInvestment"
                    className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                  >
                    Total Investment Amount (₹)
                  </label>
                  <input
                    id="totalInvestment"
                    type="number"
                    inputMode="numeric"
                    value={input.totalInvestment}
                    onChange={(e) =>
                      handleInputChange("totalInvestment", e.target.value)
                    }
                    className={inputCls}
                    placeholder="1200000"
                    min="0"
                    aria-describedby="totalInvestment-hint"
                  />
                </div>

                <div>
                  <label
                    htmlFor="monthlyContribution"
                    className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                  >
                    Monthly Contribution (₹)
                  </label>
                  <input
                    id="monthlyContribution"
                    type="number"
                    inputMode="numeric"
                    value={input.monthlyContribution}
                    onChange={(e) =>
                      handleInputChange("monthlyContribution", e.target.value)
                    }
                    className={inputCls}
                    placeholder="100000"
                    min="0"
                  />
                </div>

                <div>
                  <label
                    htmlFor="duration"
                    className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                  >
                    Duration (Months)
                  </label>
                  <input
                    id="duration"
                    type="number"
                    inputMode="numeric"
                    value={input.duration}
                    onChange={(e) =>
                      handleInputChange("duration", e.target.value)
                    }
                    className={inputCls}
                    placeholder="12"
                    min="1"
                    max="120"
                  />
                </div>

                <div>
                  <label
                    htmlFor="annualReturn"
                    className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                  >
                    Annual Return Rate (%)
                  </label>
                  <input
                    id="annualReturn"
                    type="number"
                    inputMode="decimal"
                    value={input.annualReturn}
                    onChange={(e) =>
                      handleInputChange("annualReturn", e.target.value)
                    }
                    className={inputCls}
                    placeholder="20"
                    min="0"
                    max="100"
                    aria-describedby="annualReturn-hint"
                  />
                  <p
                    id="annualReturn-hint"
                    className="text-text-muted text-xs mt-2"
                  >
                    As per applicable investment terms
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="plan"
                    className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2"
                  >
                    Investment Plan
                  </label>
                  <select
                    id="plan"
                    value={input.plan}
                    onChange={(e) => handleInputChange("plan", e.target.value)}
                    className={inputCls}
                  >
                    <option value="direct-cash">Direct Cash Investment</option>
                    <option value="emi-investment">EMI Investment</option>
                    <option value="partnership">50/50 Partnership</option>
                    <option value="profile">Profile Investment</option>
                  </select>
                </div>

                <button
                  onClick={handleCalculate}
                  className="w-full py-3 sm:py-4 rounded-xl bg-gradient-gold text-white font-bold text-sm hover:opacity-90 transition-all duration-300 hover:scale-[1.02] shadow-gold flex items-center justify-center gap-2"
                  style={{ minHeight: "48px" }}
                  type="button"
                >
                  <BarChart3 className="w-5 h-5" aria-hidden="true" />
                  Calculate Returns
                </button>
              </div>
            </div>

            {/* Results */}
            <div>
              {result ? (
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-deep">
                  <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-champagne" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-text-dark">
                        Investment Results
                      </h2>
                      <p className="text-text-muted text-xs sm:text-sm">
                        Based on your inputs
                      </p>
                    </div>
                  </div>

                  {/* Key numbers */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5 sm:mb-6">
                    <div className="bg-ivory rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-stone">
                      <p className="text-text-muted text-xs font-bold uppercase tracking-wider mb-2">
                        Total Investment
                      </p>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-dark font-serif break-all">
                        {formatCurrency(input.totalInvestment)}
                      </p>
                    </div>
                    <div className="bg-ivory rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-stone">
                      <p className="text-text-muted text-xs font-bold uppercase tracking-wider mb-2">
                        Illustrative Return
                      </p>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-champagne font-serif break-all">
                        {formatCurrency(result.returnAmount)}
                      </p>
                    </div>
                  </div>

                  <div className="bg-obsidian rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-5 sm:mb-6">
                    <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-2">
                      Illustrative Total Value
                    </p>
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-serif break-all">
                      {formatCurrency(result.totalValue)}
                    </p>
                  </div>

                  {/* Monthly breakdown */}
                  <div className="mb-5 sm:mb-6">
                    <h3 className="font-bold text-text-dark mb-4 text-sm">
                      Monthly Breakdown (First 6 months)
                    </h3>
                    <div className="space-y-3">
                      {breakdown.slice(0, 6).map((m) => (
                        <div
                          key={m.month}
                          className="flex items-center justify-between py-3 border-b border-stone last:border-0 text-sm"
                        >
                          <span className="text-text-muted w-20 shrink-0">
                            Month {m.month}
                          </span>
                          <div className="flex-1 mx-4 min-w-0">
                            <div className="h-2 bg-stone rounded-full overflow-hidden">
                              <div
                                className="h-full bg-champagne rounded-full transition-all duration-500"
                                style={{
                                  width: `${Math.min(
                                    100,
                                    ((m.contribution /
                                      input.totalInvestment) *
                                      100)
                                  ).toFixed(1)}%`,
                                }}
                              />
                            </div>
                          </div>
                          <span className="font-semibold text-text-dark text-right shrink-0">
                            {formatCurrency(m.contribution)}
                          </span>
                        </div>
                      ))}
                    </div>
                    {breakdown.length > 6 && (
                      <p className="text-text-muted text-xs mt-4 text-center">
                        +{breakdown.length - 6} more months
                      </p>
                    )}
                  </div>

                  <Link
                    href="/investment-plans"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 sm:py-4 rounded-xl bg-gradient-gold text-white font-bold text-sm hover:opacity-90 transition-all duration-300"
                    style={{ minHeight: "48px" }}
                  >
                    View Investment Plans
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[400px] sm:min-h-[500px] shadow-card">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mx-auto mb-6">
                    <Calculator
                      className="w-8 h-8 sm:w-10 sm:h-10 text-champagne"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-text-dark mb-3">
                    Enter Investment Details
                  </h3>
                  <p className="text-text-muted text-sm sm:text-base max-w-sm">
                    Fill in the form and click &ldquo;Calculate Returns&rdquo; to see your
                    investment potential.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 sm:py-16 bg-stone border-t border-stone">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-stone p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-champagne/10 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-champagne" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-text-dark text-base sm:text-lg">
                Important Disclaimer
              </h3>
            </div>
            <div className="space-y-3 text-text-muted text-sm sm:text-base leading-relaxed">
              <p>
                <span className="font-semibold text-text-dark">
                  Illustrative Calculation:
                </span>{" "}
                Results are for illustration only. Actual returns may vary per
                applicable investment terms.
              </p>
              <p>
                <span className="font-semibold text-text-dark">
                  Not Guaranteed:
                </span>{" "}
                Returns are not guaranteed unless explicitly stated in legally
                binding documentation.
              </p>
              <p>
                <span className="font-semibold text-text-dark">
                  Professional Advice:
                </span>{" "}
                Please consult a qualified financial advisor before making any
                investment decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 md:py-32 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(201,164,92,.15) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16 text-center relative z-10">
          <h2
            className="font-serif font-bold text-white mb-6 leading-tight"
            style={{ fontSize: "clamp(1.75rem,5vw,3.5rem)" }}
          >
            Ready to Start Your Investment Journey?
          </h2>
          <p className="text-white/70 text-base sm:text-lg md:text-xl mb-10 sm:mb-12 max-w-2xl mx-auto">
            Explore our investment plans or find the perfect property opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/investment-plans"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-gold text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-semibold transition-all duration-300 hover:opacity-90 hover:scale-[1.02] shadow-gold"
              style={{ minHeight: "52px" }}
            >
              View Investment Plans
              <ArrowRight
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-3 border border-white/25 text-white font-semibold text-sm px-8 sm:px-10 py-4 sm:py-5 rounded-xl hover:border-white/50 hover:bg-white/5 transition-all"
              style={{ minHeight: "52px" }}
            >
              Explore Properties
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
