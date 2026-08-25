"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Wallet,
  PieChart,
  Calendar,
  FileText,
  Building,
  User,
  Shield,
  Bell,
  LogOut,
  ArrowRight,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const stats = {
    totalInvested: 2500000,
    activeInvestments: 3,
    portfolioValue: 2875000,
    returns: 375000,
    nextPayment: 100000,
  };

  const investments = [
    {
      id: "1",
      name: "Premium Residential Complex",
      location: "Indore",
      amount: 1000000,
      plan: "Direct Cash",
      status: "Active",
      returns: 200000,
    },
    {
      id: "2",
      name: "Commercial Office Space",
      location: "Vijay Nagar ,Indore",
      amount: 1000000,
      plan: "EMI Investment",
      status: "Active",
      returns: 150000,
    },
    {
      id: "3",
      name: "Mixed-Use Development",
      location: "Indore",
      amount: 500000,
      plan: "50/50 Partnership",
      status: "Active",
      returns: 25000,
    },
  ];

  const transactions = [
    {
      id: "1",
      type: "Investment",
      amount: 100000,
      date: "2024-08-01",
      status: "Completed",
    },
    {
      id: "2",
      type: "Return",
      amount: 25000,
      date: "2024-07-15",
      status: "Completed",
    },
    {
      id: "3",
      type: "Investment",
      amount: 100000,
      date: "2024-07-01",
      status: "Completed",
    },
  ];

  const tabs = [
    { id: "overview", label: "Overview", Icon: PieChart },
    { id: "investments", label: "Investments", Icon: Building },
    { id: "transactions", label: "Transactions", Icon: Wallet },
    { id: "documents", label: "Documents", Icon: FileText },
    { id: "profile", label: "Profile", Icon: User },
    { id: "kyc", label: "KYC", Icon: Shield },
  ];

  const inputCls =
    "w-full px-4 py-3 rounded-xl border border-border bg-white text-text-dark focus:outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/20 transition-all duration-200 text-base";

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setMenuOpen(false);
  };

  const currentTab = tabs.find((t) => t.id === activeTab);

  return (
    <main className="min-h-screen bg-ivory text-text-dark">
      {/* Header */}
      <div className="bg-obsidian border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16 py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-serif font-bold text-lg sm:text-2xl text-white leading-tight">
              Investor Dashboard
            </h1>
            <p className="text-white/50 text-xs sm:text-sm mt-0.5">
              Welcome back, Investor
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/15 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-white/70" aria-hidden="true" />
            </button>
            <Link
              href="/login"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white/70 hover:text-white hover:bg-white/15 transition-colors text-sm font-medium"
              style={{ minHeight: "44px" }}
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Logout
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16 py-5 sm:py-8">
        {/* Mobile: current tab label + hamburger */}
        <div className="flex items-center justify-between mb-4 sm:hidden">
          <div className="flex items-center gap-2">
            {currentTab && (
              <currentTab.Icon
                className="w-4 h-4 text-champagne"
                aria-hidden="true"
              />
            )}
            <span className="font-semibold text-text-dark text-sm">
              {currentTab?.label}
            </span>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone bg-white text-text-dark text-sm font-medium"
            aria-expanded={menuOpen}
            aria-label="Navigation menu"
            style={{ minHeight: "44px" }}
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
            Menu
          </button>
        </div>

        {/* Mobile nav dropdown */}
        {menuOpen && (
          <div className="sm:hidden mb-4 bg-white rounded-2xl border border-stone shadow-mid overflow-hidden">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => handleTabChange(id)}
                className={`w-full flex items-center gap-3 px-4 py-4 text-sm font-medium transition-colors border-b border-stone last:border-0 text-left ${
                  activeTab === id
                    ? "bg-obsidian text-white"
                    : "text-text-dark hover:bg-stone/40"
                }`}
                style={{ minHeight: "52px" }}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Desktop tab bar */}
        <div
          className="hidden sm:flex flex-wrap gap-1.5 mb-8 bg-white rounded-2xl border border-stone p-2 shadow-card"
          role="tablist"
        >
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-obsidian text-white shadow-mid"
                  : "text-text-muted hover:text-text-dark hover:bg-stone/50"
              }`}
              style={{ minHeight: "44px" }}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="space-y-6 sm:space-y-8">
            {/* Stats grid — 2 col on mobile, up to 5 on desktop */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {[
                {
                  Icon: Wallet,
                  label: "Total Invested",
                  value: `₹${(stats.totalInvested / 100000).toFixed(1)}L`,
                  hi: false,
                },
                {
                  Icon: Building,
                  label: "Active",
                  value: `${stats.activeInvestments}`,
                  hi: false,
                },
                {
                  Icon: PieChart,
                  label: "Portfolio",
                  value: `₹${(stats.portfolioValue / 100000).toFixed(1)}L`,
                  hi: false,
                },
                {
                  Icon: TrendingUp,
                  label: "Returns",
                  value: `₹${(stats.returns / 100000).toFixed(1)}L`,
                  hi: true,
                },
                {
                  Icon: Calendar,
                  label: "Next Payment",
                  value: `₹${(stats.nextPayment / 100000).toFixed(0)}L`,
                  hi: false,
                },
              ].map(({ Icon, label, value, hi }) => (
                <div
                  key={label}
                  className={`rounded-2xl border p-4 sm:p-5 shadow-card ${
                    hi
                      ? "border-success/30 bg-success/10"
                      : "border-stone bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Icon
                      className={`w-5 h-5 ${hi ? "text-success" : "text-text-muted"}`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`text-xl sm:text-2xl font-bold leading-tight ${hi ? "text-success" : "text-text-dark"}`}
                  >
                    {value}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-text-muted mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent Investments */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-7 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark">
                  Recent Investments
                </h2>
                <button
                  onClick={() => setActiveTab("investments")}
                  className="text-champagne hover:text-champagneDark flex items-center gap-1 text-sm font-semibold transition-colors"
                >
                  View All
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="space-y-3">
                {investments.map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-start sm:items-center justify-between p-4 rounded-xl bg-stone/50 hover:bg-stone transition-colors gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-text-dark text-sm truncate">
                        {inv.name}
                      </h3>
                      <p className="text-text-muted text-xs mt-0.5">
                        {inv.plan}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold text-text-dark text-sm">
                        ₹{(inv.amount / 100000).toFixed(1)}L
                      </p>
                      <p className="text-success text-xs font-semibold mt-0.5">
                        +₹{(inv.returns / 100000).toFixed(1)}L
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-7 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark">
                  Recent Transactions
                </h2>
                <button
                  onClick={() => setActiveTab("transactions")}
                  className="text-champagne hover:text-champagneDark flex items-center gap-1 text-sm font-semibold transition-colors"
                >
                  View All
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-stone/50 hover:bg-stone transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-text-dark text-sm">
                        {tx.type}
                      </p>
                      <p className="text-text-muted text-xs mt-0.5">{tx.date}</p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-semibold text-sm ${
                          tx.type === "Return" ? "text-success" : "text-text-dark"
                        }`}
                      >
                        {tx.type === "Return" ? "+" : "−"}₹
                        {(tx.amount / 100000).toFixed(1)}L
                      </p>
                      <p className="text-text-muted text-xs mt-0.5">
                        {tx.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Investments tab */}
        {activeTab === "investments" && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-card">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-6">
              My Investments
            </h2>
            <div className="space-y-4">
              {investments.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 sm:p-6 rounded-2xl border border-stone hover:border-champagne/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-text-dark text-base mb-1">
                        {inv.name}
                      </h3>
                      <p className="text-text-muted text-xs">{inv.location}</p>
                    </div>
                    <Link
                      href={`/properties/${inv.id}`}
                      className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone text-text-muted hover:text-champagne hover:border-champagne text-xs font-medium transition-all"
                      style={{ minHeight: "44px" }}
                    >
                      Details
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    {[
                      {
                        l: "Amount",
                        v: `₹${(inv.amount / 100000).toFixed(1)}L`,
                        hi: false,
                      },
                      { l: "Plan", v: inv.plan, hi: false },
                      {
                        l: "Returns",
                        v: `₹${(inv.returns / 100000).toFixed(1)}L`,
                        hi: true,
                      },
                      { l: "Status", v: inv.status, hi: true },
                    ].map(({ l, v, hi }) => (
                      <div key={l}>
                        <p className="text-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                          {l}
                        </p>
                        <p
                          className={`font-semibold text-sm ${
                            hi ? "text-success" : "text-text-dark"
                          }`}
                        >
                          {v}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Transactions */}
        {activeTab === "transactions" && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-card">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-6">
              Transaction History
            </h2>
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 sm:p-5 rounded-2xl border border-stone hover:border-champagne/30 transition-colors gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-text-dark text-sm sm:text-base">
                      {tx.type}
                    </p>
                    <p className="text-text-muted text-xs mt-0.5">{tx.date}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={`font-semibold text-sm sm:text-base ${
                        tx.type === "Return" ? "text-success" : "text-text-dark"
                      }`}
                    >
                      {tx.type === "Return" ? "+" : "−"}₹
                      {(tx.amount / 100000).toFixed(1)}L
                    </p>
                    <p className="text-text-muted text-xs mt-0.5">
                      {tx.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documents */}
        {activeTab === "documents" && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-card">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-6">
              My Documents
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  name: "Investment Agreement — Premium Residential",
                  date: "2024-01-15",
                },
                {
                  name: "Investment Agreement — Commercial Office",
                  date: "2024-02-01",
                },
                { name: "KYC Documents", date: "2024-01-10" },
                { name: "Payment Receipts", date: "2024-08-01" },
              ].map((doc, i) => (
                <div
                  key={i}
                  className="p-4 sm:p-5 rounded-2xl border border-stone hover:border-champagne/30 flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-champagne/10 border border-champagne/20 flex items-center justify-center shrink-0">
                      <FileText
                        className="w-5 h-5 text-champagne"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-text-dark text-sm truncate">
                        {doc.name}
                      </p>
                      <p className="text-text-muted text-xs mt-0.5">
                        {doc.date} · PDF
                      </p>
                    </div>
                  </div>
                  <button
                    className="text-champagne hover:text-champagneDark font-semibold text-xs sm:text-sm shrink-0 transition-colors"
                    style={{ minHeight: "44px", padding: "0 8px" }}
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-card">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-6">
              Profile Settings
            </h2>
            <div className="max-w-lg space-y-5">
              {[
                { label: "Full Name", id: "fullName", type: "text", value: "John Doe", autocomplete: "name" },
                { label: "Email", id: "profileEmail", type: "email", value: "john@example.com", autocomplete: "email" },
                {
                  label: "Phone",
                  id: "profilePhone",
                  type: "tel",
                  value: "+91 98765 43210",
                  autocomplete: "tel",
                },
              ].map(({ label, id, type, value, autocomplete }) => (
                <div key={id}>
                  <label
                    htmlFor={id}
                    className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2"
                  >
                    {label}
                  </label>
                  <input
                    id={id}
                    type={type}
                    defaultValue={value}
                    autoComplete={autocomplete}
                    className={inputCls}
                  />
                </div>
              ))}
              <button
                className="w-full py-3 sm:py-4 rounded-xl bg-obsidian text-white font-bold text-sm hover:bg-midnight transition-all duration-200"
                style={{ minHeight: "48px" }}
                type="button"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* KYC */}
        {activeTab === "kyc" && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-8 shadow-card">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-6">
              KYC Status
            </h2>
            <div className="max-w-lg">
              <div className="rounded-2xl border border-success/30 bg-success/10 p-5 sm:p-6 mb-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center shrink-0">
                  <Shield
                    className="w-6 h-6 text-success"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-success text-base sm:text-lg">
                    KYC Verified
                  </h3>
                  <p className="text-success/70 text-xs sm:text-sm mt-0.5">
                    Your documents have been verified.
                  </p>
                </div>
              </div>
              {[
                "PAN Card",
                "Aadhaar Card",
                "Address Proof",
                "Bank Account Proof",
              ].map((doc) => (
                <div
                  key={doc}
                  className="flex items-center justify-between p-4 sm:p-5 rounded-xl border border-stone mb-3 last:mb-0"
                >
                  <span className="font-medium text-text-dark text-sm sm:text-base">
                    {doc}
                  </span>
                  <span className="text-success font-semibold text-xs sm:text-sm">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
