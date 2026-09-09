"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp, Wallet, PieChart, Calendar,
  FileText, Building, User, Shield,
  Bell, LogOut, ArrowRight, ChevronRight,
  Menu, X, Download,
} from "lucide-react";

const F = "var(--font-inter)";
const SERIF = "var(--font-playfair), Georgia, serif";

/* ─── shared token colours ─── */
const C = {
  ivory:     "#F8F4ED",
  white:     "#FFFFFF",
  charcoal:  "#1A1A1A",
  charcoal2: "#0F0F0F",
  sand:      "#E8E0D4",
  sandBg:    "#F0EBE2",
  muted:     "#7A7A7A",
  gold:      "#8B7355",
  goldLight: "#C9A87A",
  green:     "#3D6B3D",
  greenBg:   "rgba(61,107,61,0.10)",
  greenBdr:  "rgba(61,107,61,0.22)",
};

/* ─── Stat card ─── */
function StatCard({ Icon, label, value, highlight, sublabel }: {
  Icon: React.ElementType; label: string; value: string;
  highlight?: boolean; sublabel?: string;
}) {
  return (
    <div style={{
      background:    highlight ? C.greenBg   : C.white,
      border:        `1px solid ${highlight ? C.greenBdr : C.sand}`,
      borderRadius:  "18px",
      padding:       "clamp(16px,2.2vw,22px)",
      transition:    "box-shadow 0.25s ease",
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(26,26,26,0.08)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
    >
      <div style={{ marginBottom: "12px" }}>
        <Icon style={{ width: "18px", height: "18px", color: highlight ? C.green : C.muted }} aria-hidden="true" />
      </div>
      <p style={{
        fontFamily: SERIF,
        fontSize:   "clamp(20px,2.5vw,26px)",
        fontWeight: 700,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        color: highlight ? C.green : C.charcoal,
        marginBottom: "5px",
      }}>
        {value}
      </p>
      <p style={{
        fontSize:      "10px",
        fontWeight:    700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color:         C.muted,
        fontFamily:    F,
      }}>
        {label}
      </p>
      {sublabel && (
        <p style={{ fontSize: "11px", color: C.gold, fontFamily: F, marginTop: "3px" }}>{sublabel}</p>
      )}
    </div>
  );
}

/* ─── Row item ─── */
function DataRow({ children, last }: { children: React.ReactNode; last?: boolean }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "clamp(14px,2vw,17px) 0",
      borderBottom: last ? "none" : `1px solid rgba(232,224,212,0.60)`,
      gap: "12px",
    }}>
      {children}
    </div>
  );
}

/* ─── Section card ─── */
function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: C.white, borderRadius: "20px",
      border: `1px solid ${C.sand}`,
      boxShadow: "0 2px 16px rgba(26,26,26,0.05)",
      overflow: "hidden",
      ...style,
    }}>
      {children}
    </div>
  );
}

function CardHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "clamp(18px,2.8vw,24px) clamp(20px,3vw,28px)",
      borderBottom: `1px solid ${C.sand}`,
    }}>
      <h2 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(17px,1.9vw,20px)", color: C.charcoal, letterSpacing: "-0.02em" }}>
        {title}
      </h2>
      {action}
    </div>
  );
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [menuOpen, setMenuOpen]   = useState(false);

  /* ── mock data (unchanged) ── */
  const stats = {
    totalInvested:    2500000,
    activeInvestments: 3,
    portfolioValue:   2875000,
    returns:          375000,
    nextPayment:      100000,
  };

  const investments = [
    { id: "1", name: "Premium Residential Complex", location: "Indore",           amount: 1000000, plan: "Direct Cash",    status: "Active", returns: 200000 },
    { id: "2", name: "Commercial Office Space",     location: "Vijay Nagar, Indore", amount: 1000000, plan: "EMI Investment", status: "Active", returns: 150000 },
    { id: "3", name: "Mixed-Use Development",       location: "Indore",           amount: 500000,  plan: "50/50 Partnership", status: "Active", returns: 25000 },
  ];

  const transactions = [
    { id: "1", type: "Investment", amount: 100000, date: "2024-08-01", status: "Completed" },
    { id: "2", type: "Return",     amount: 25000,  date: "2024-07-15", status: "Completed" },
    { id: "3", type: "Investment", amount: 100000, date: "2024-07-01", status: "Completed" },
  ];

  const tabs = [
    { id: "overview",      label: "Overview",      Icon: PieChart  },
    { id: "investments",   label: "Investments",   Icon: Building  },
    { id: "transactions",  label: "Transactions",  Icon: Wallet    },
    { id: "documents",     label: "Documents",     Icon: FileText  },
    { id: "profile",       label: "Profile",       Icon: User      },
    { id: "kyc",           label: "KYC",           Icon: Shield    },
  ];

  const handleTabChange = (id: string) => { setActiveTab(id); setMenuOpen(false); };
  const currentTab = tabs.find(t => t.id === activeTab);

  /* shared input style — 16px prevents iOS auto-zoom on focus */
  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px",
    borderRadius: "10px", border: `1px solid ${C.sand}`,
    background: C.white, color: C.charcoal,
    fontFamily: F, fontSize: "16px", outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxSizing: "border-box",
  };

  return (
    <main style={{ minHeight: "100vh", background: C.ivory, color: C.charcoal }}>

      {/* ── HEADER ── */}
      <div style={{ background: "#0A0807", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16"
          style={{ paddingTop: "clamp(14px,2vw,18px)", paddingBottom: "clamp(14px,2vw,18px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(17px,2vw,22px)", color: "#F8F4ED", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              Investor Dashboard
            </h1>
            <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "12px", fontFamily: F, marginTop: "3px" }}>
              Welcome back, Investor
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
            <button
              aria-label="Notifications"
              style={{
                width: "44px", height: "44px", borderRadius: "12px",
                background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)",
                display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.14)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
            >
              <Bell style={{ width: "18px", height: "18px", color: "rgba(248,244,237,0.70)" }} aria-hidden="true" />
            </button>
            <Link href="/login"
              style={{
                display: "none",
                alignItems: "center", gap: "8px",
                padding: "10px 16px", borderRadius: "10px",
                background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)",
                color: "rgba(248,244,237,0.70)", fontFamily: F, fontSize: "13px", fontWeight: 500,
                textDecoration: "none", minHeight: "44px",
                transition: "all 0.2s ease",
              }}
              className="sm:!flex"
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#F8F4ED"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.14)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(248,244,237,0.70)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
            >
              <LogOut style={{ width: "15px", height: "15px" }} aria-hidden="true" /> Logout
            </Link>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-16" style={{ paddingTop: "clamp(20px,3vw,32px)", paddingBottom: "clamp(40px,6vw,72px)" }}>

        {/* Mobile tab header */}
        <div className="flex items-center justify-between mb-4 sm:hidden">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {currentTab && <currentTab.Icon style={{ width: "16px", height: "16px", color: C.gold }} aria-hidden="true" />}
            <span style={{ fontWeight: 700, color: C.charcoal, fontSize: "14px", fontFamily: F }}>{currentTab?.label}</span>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Navigation menu"
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "10px 16px", borderRadius: "10px",
              border: `1px solid ${C.sand}`, background: C.white,
              color: C.charcoal, fontFamily: F, fontSize: "13px", fontWeight: 600,
              cursor: "pointer", minHeight: "44px",
            }}
          >
            {menuOpen ? <X style={{ width: "15px", height: "15px" }} aria-hidden="true" /> : <Menu style={{ width: "15px", height: "15px" }} aria-hidden="true" />}
            Menu
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="sm:hidden" style={{ background: C.white, borderRadius: "16px", border: `1px solid ${C.sand}`, boxShadow: "0 8px 32px rgba(26,26,26,0.10)", overflow: "hidden", marginBottom: "16px" }}>
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleTabChange(id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: "12px",
                  padding: "15px 18px",
                  background: activeTab === id ? C.charcoal2 : "transparent",
                  color: activeTab === id ? "#F8F4ED" : C.charcoal,
                  borderBottom: `1px solid ${C.sand}`,
                  fontFamily: F, fontSize: "14px", fontWeight: activeTab === id ? 700 : 500,
                  cursor: "pointer", minHeight: "52px",
                  transition: "background 0.15s ease",
                  textAlign: "left",
                }}
              >
                <Icon style={{ width: "16px", height: "16px", flexShrink: 0 }} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Desktop tab bar — scrollable on tablet so 6 tabs always fit */}
        <div
          role="tablist"
          className="hidden sm:flex"
          style={{
            flexWrap: "nowrap",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            gap: "6px",
            background: C.white, borderRadius: "16px",
            border: `1px solid ${C.sand}`, padding: "8px",
            boxShadow: "0 2px 12px rgba(26,26,26,0.05)",
            marginBottom: "clamp(20px,3vw,32px)",
            scrollbarWidth: "none",
          }}
        >
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                padding: "10px 18px", borderRadius: "10px",
                background: activeTab === id ? C.charcoal : "transparent",
                color: activeTab === id ? "#F8F4ED" : C.muted,
                fontFamily: F, fontSize: "13px", fontWeight: activeTab === id ? 700 : 500,
                cursor: "pointer", minHeight: "44px", border: "none",
                transition: "all 0.2s ease",
                flexShrink: 0,
                whiteSpace: "nowrap",
                boxShadow: activeTab === id ? "0 4px 16px rgba(26,26,26,0.18)" : "none",
              }}
              onMouseEnter={e => { if (activeTab !== id) { (e.currentTarget as HTMLElement).style.background = C.sandBg; (e.currentTarget as HTMLElement).style.color = C.charcoal; } }}
              onMouseLeave={e => { if (activeTab !== id) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = C.muted; } }}
            >
              <Icon style={{ width: "15px", height: "15px" }} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(16px,2.5vw,24px)" }}>

            {/* Stats — 2-col mobile, 3-col sm, 5-col lg */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 dash-stats-grid">
              <StatCard Icon={Wallet}     label="Total Invested" value={`₹${(stats.totalInvested / 100000).toFixed(1)}L`} />
              <StatCard Icon={Building}   label="Active"         value={`${stats.activeInvestments}`} sublabel="investments" />
              <StatCard Icon={PieChart}   label="Portfolio"      value={`₹${(stats.portfolioValue / 100000).toFixed(1)}L`} />
              <StatCard Icon={TrendingUp} label="Returns"        value={`₹${(stats.returns / 100000).toFixed(1)}L`} highlight />
              <div className="col-span-2 sm:col-span-1">
                <StatCard Icon={Calendar} label="Next Payment" value={`₹${(stats.nextPayment / 100000).toFixed(0)}L`} />
              </div>
            </div>

            {/* Portfolio overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">

              {/* Recent Investments */}
              <Card>
                <CardHeader title="Recent Investments" action={
                  <button type="button" onClick={() => setActiveTab("investments")}
                    style={{ display: "flex", alignItems: "center", gap: "4px", color: C.gold, fontFamily: F, fontSize: "13px", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.7"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                  >
                    View All <ChevronRight style={{ width: "15px", height: "15px" }} aria-hidden="true" />
                  </button>
                } />
                <div style={{ padding: "0 clamp(20px,3vw,28px) clamp(16px,2.2vw,20px)" }}>
                  {investments.map((inv, i) => (
                    <DataRow key={inv.id} last={i === investments.length - 1}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <p style={{ fontFamily: F, fontWeight: 600, fontSize: "clamp(13px,1.2vw,14px)", color: C.charcoal, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {inv.name}
                        </p>
                        <p style={{ fontFamily: F, fontSize: "11px", color: C.muted, marginTop: "2px" }}>{inv.plan}</p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <p style={{ fontFamily: F, fontWeight: 700, fontSize: "clamp(13px,1.2vw,14px)", color: C.charcoal }}>
                          ₹{(inv.amount / 100000).toFixed(1)}L
                        </p>
                        <p style={{ fontFamily: F, fontSize: "11px", fontWeight: 600, color: C.green, marginTop: "2px" }}>
                          +₹{(inv.returns / 100000).toFixed(1)}L
                        </p>
                      </div>
                    </DataRow>
                  ))}
                </div>
              </Card>

              {/* Recent Transactions */}
              <Card>
                <CardHeader title="Recent Transactions" action={
                  <button type="button" onClick={() => setActiveTab("transactions")}
                    style={{ display: "flex", alignItems: "center", gap: "4px", color: C.gold, fontFamily: F, fontSize: "13px", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.7"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                  >
                    View All <ChevronRight style={{ width: "15px", height: "15px" }} aria-hidden="true" />
                  </button>
                } />
                <div style={{ padding: "0 clamp(20px,3vw,28px) clamp(16px,2.2vw,20px)" }}>
                  {transactions.map((tx, i) => (
                    <DataRow key={tx.id} last={i === transactions.length - 1}>
                      <div>
                        <p style={{ fontFamily: F, fontWeight: 600, fontSize: "clamp(13px,1.2vw,14px)", color: C.charcoal }}>{tx.type}</p>
                        <p style={{ fontFamily: F, fontSize: "11px", color: C.muted, marginTop: "2px" }}>{tx.date}</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontFamily: F, fontWeight: 700, fontSize: "clamp(13px,1.2vw,14px)", color: tx.type === "Return" ? C.green : C.charcoal }}>
                          {tx.type === "Return" ? "+" : "−"}₹{(tx.amount / 100000).toFixed(1)}L
                        </p>
                        <p style={{ fontFamily: F, fontSize: "11px", color: C.muted, marginTop: "2px" }}>{tx.status}</p>
                      </div>
                    </DataRow>
                  ))}
                </div>
              </Card>
            </div>

            {/* Quick links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                { href: "/investment-plans", label: "Explore Plans",     desc: "View all investment options", Icon: TrendingUp },
                { href: "/calculator",       label: "Run Calculator",    desc: "Model your returns",          Icon: PieChart   },
                { href: "/properties",       label: "Browse Properties", desc: "Curated opportunities",       Icon: Building   },
              ].map(({ href, label, desc, Icon }) => (
                <Link key={href} href={href}
                  style={{
                    display: "flex", alignItems: "center", gap: "14px",
                    padding: "clamp(16px,2.2vw,20px)",
                    background: C.white, border: `1px solid ${C.sand}`,
                    borderRadius: "16px", textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,115,85,0.30)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(26,26,26,0.08)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.sand; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon style={{ width: "18px", height: "18px", color: C.gold }} aria-hidden="true" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontFamily: F, fontWeight: 600, fontSize: "14px", color: C.charcoal }}>{label}</p>
                    <p style={{ fontFamily: F, fontSize: "12px", color: C.muted, marginTop: "2px" }}>{desc}</p>
                  </div>
                  <ArrowRight style={{ width: "14px", height: "14px", color: C.gold, flexShrink: 0, marginLeft: "auto" }} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── INVESTMENTS ── */}
        {activeTab === "investments" && (
          <Card>
            <CardHeader title="My Investments" />
            <div style={{ padding: "clamp(16px,2.5vw,24px) clamp(20px,3vw,28px)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {investments.map(inv => (
                  <div key={inv.id} style={{
                    padding: "clamp(16px,2.2vw,22px)",
                    borderRadius: "14px", border: `1px solid ${C.sand}`,
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,115,85,0.28)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(26,26,26,0.07)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.sand; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <h3 style={{ fontFamily: F, fontWeight: 600, fontSize: "clamp(13px,1.3vw,15px)", color: C.charcoal, marginBottom: "3px" }}>{inv.name}</h3>
                        <p style={{ fontFamily: F, fontSize: "12px", color: C.muted }}>{inv.location}</p>
                      </div>
                      <Link href={`/properties/${inv.id}`}
                        style={{
                          display: "flex", alignItems: "center", gap: "6px",
                          padding: "8px 14px", borderRadius: "8px",
                          border: `1px solid ${C.sand}`, color: C.muted,
                          fontFamily: F, fontSize: "12px", fontWeight: 500,
                          textDecoration: "none", minHeight: "40px", flexShrink: 0,
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = C.gold; (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,115,85,0.35)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = C.muted; (e.currentTarget as HTMLElement).style.borderColor = C.sand; }}
                      >
                        Details <ArrowRight style={{ width: "12px", height: "12px" }} aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { l: "Amount",  v: `₹${(inv.amount / 100000).toFixed(1)}L`, hi: false },
                        { l: "Plan",    v: inv.plan,                                 hi: false },
                        { l: "Returns", v: `₹${(inv.returns / 100000).toFixed(1)}L`, hi: true },
                        { l: "Status",  v: inv.status,                               hi: true  },
                      ].map(({ l, v, hi }) => (
                        <div key={l}>
                          <p style={{ fontFamily: F, fontSize: "9px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.muted, marginBottom: "3px" }}>{l}</p>
                          <p style={{ fontFamily: F, fontWeight: 600, fontSize: "clamp(12px,1.2vw,14px)", color: hi ? C.green : C.charcoal }}>{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}

        {/* ── TRANSACTIONS ── */}
        {activeTab === "transactions" && (
          <Card>
            <CardHeader title="Transaction History" />
            <div style={{ padding: "0 clamp(20px,3vw,28px) clamp(16px,2.2vw,22px)" }}>
              {transactions.map((tx, i) => (
                <DataRow key={tx.id} last={i === transactions.length - 1}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0, flex: 1 }}>
                    <div style={{
                      width: "38px", height: "38px", borderRadius: "10px", flexShrink: 0,
                      background: tx.type === "Return" ? C.greenBg : "rgba(26,26,26,0.06)",
                      border: `1px solid ${tx.type === "Return" ? C.greenBdr : "rgba(26,26,26,0.10)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {tx.type === "Return"
                        ? <TrendingUp style={{ width: "16px", height: "16px", color: C.green }} />
                        : <Wallet    style={{ width: "16px", height: "16px", color: C.muted }} />
                      }
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontFamily: F, fontWeight: 600, fontSize: "clamp(13px,1.2vw,14px)", color: C.charcoal }}>{tx.type}</p>
                      <p style={{ fontFamily: F, fontSize: "11px", color: C.muted, marginTop: "2px" }}>{tx.date}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <p style={{ fontFamily: F, fontWeight: 700, fontSize: "clamp(13px,1.2vw,14px)", color: tx.type === "Return" ? C.green : C.charcoal }}>
                      {tx.type === "Return" ? "+" : "−"}₹{(tx.amount / 100000).toFixed(1)}L
                    </p>
                    <p style={{ fontFamily: F, fontSize: "11px", color: C.muted, marginTop: "2px" }}>{tx.status}</p>
                  </div>
                </DataRow>
              ))}
            </div>
          </Card>
        )}

        {/* ── DOCUMENTS ── */}
        {activeTab === "documents" && (
          <Card>
            <CardHeader title="My Documents" />
            <div style={{ padding: "clamp(16px,2.5vw,24px) clamp(20px,3vw,28px)" }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { name: "Investment Agreement — Premium Residential", date: "2024-01-15" },
                  { name: "Investment Agreement — Commercial Office",   date: "2024-02-01" },
                  { name: "KYC Documents",                              date: "2024-01-10" },
                  { name: "Payment Receipts",                           date: "2024-08-01" },
                ].map((doc, i) => (
                  <div key={i}
                    style={{
                      padding: "clamp(14px,2vw,18px)",
                      borderRadius: "14px", border: `1px solid ${C.sand}`,
                      display: "flex", alignItems: "center", gap: "14px",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,115,85,0.28)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(26,26,26,0.06)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.sand; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                  >
                    <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <FileText style={{ width: "18px", height: "18px", color: C.gold }} aria-hidden="true" />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <p style={{ fontFamily: F, fontWeight: 600, fontSize: "clamp(12px,1.2vw,14px)", color: C.charcoal, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{doc.name}</p>
                      <p style={{ fontFamily: F, fontSize: "11px", color: C.muted, marginTop: "2px" }}>{doc.date} · PDF</p>
                    </div>
                    <button type="button"
                      style={{
                        display: "flex", alignItems: "center", gap: "6px",
                        padding: "8px 12px", borderRadius: "8px",
                        border: `1px solid ${C.sand}`, background: "transparent",
                        color: C.gold, fontFamily: F, fontSize: "12px", fontWeight: 600,
                        cursor: "pointer", flexShrink: 0, minHeight: "40px",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(139,115,85,0.08)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,115,85,0.30)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = C.sand; }}
                    >
                      <Download style={{ width: "13px", height: "13px" }} aria-hidden="true" /> Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}

        {/* ── PROFILE ── */}
        {activeTab === "profile" && (
          <Card>
            <CardHeader title="Profile Settings" />
            <div style={{ padding: "clamp(20px,3vw,28px)", maxWidth: "min(560px, 100%)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(16px,2.2vw,20px)" }}>
                {[
                  { label: "Full Name", id: "fullName",     type: "text",  value: "John Doe",         autocomplete: "name"  },
                  { label: "Email",     id: "profileEmail", type: "email", value: "john@example.com",  autocomplete: "email" },
                  { label: "Phone",     id: "profilePhone", type: "tel",   value: "+91 98765 43210",   autocomplete: "tel"   },
                ].map(({ label, id, type, value, autocomplete }) => (
                  <div key={id}>
                    <label htmlFor={id} style={{ display: "block", fontFamily: F, fontSize: "10px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: C.muted, marginBottom: "8px" }}>
                      {label}
                    </label>
                    <input
                      id={id} type={type} defaultValue={value} autoComplete={autocomplete}
                      style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,115,85,0.12)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = C.sand; e.currentTarget.style.boxShadow = "none"; }}
                    />
                  </div>
                ))}
                <button type="button"
                  style={{
                    width: "100%", padding: "14px 24px",
                    borderRadius: "10px", background: C.charcoal, color: "#F8F4ED",
                    fontFamily: F, fontSize: "15px", fontWeight: 700,
                    border: "none", cursor: "pointer", minHeight: "52px",
                    transition: "opacity 0.2s ease, transform 0.2s ease",
                    marginTop: "4px",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "scale(1.01)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </Card>
        )}

        {/* ── KYC ── */}
        {activeTab === "kyc" && (
          <Card>
            <CardHeader title="KYC Status" />
            <div style={{ padding: "clamp(20px,3vw,28px)", maxWidth: "min(560px, 100%)" }}>
              {/* Verified badge */}
              <div style={{
                display: "flex", alignItems: "center", gap: "16px",
                padding: "clamp(18px,2.5vw,22px)",
                background: C.greenBg, border: `1px solid ${C.greenBdr}`,
                borderRadius: "14px", marginBottom: "20px",
              }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(61,107,61,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Shield style={{ width: "22px", height: "22px", color: C.green }} aria-hidden="true" />
                </div>
                <div>
                  <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: "clamp(15px,1.5vw,17px)", color: C.green }}>KYC Verified</h3>
                  <p style={{ fontFamily: F, fontSize: "12px", color: "rgba(61,107,61,0.70)", marginTop: "3px" }}>Your documents have been verified successfully.</p>
                </div>
              </div>

              {/* Document list */}
              {["PAN Card", "Aadhaar Card", "Address Proof", "Bank Account Proof"].map((doc, i, arr) => (
                <div key={doc} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "clamp(13px,1.8vw,16px) clamp(16px,2.2vw,20px)",
                  borderRadius: "10px", border: `1px solid ${C.sand}`,
                  background: C.white,
                  marginBottom: i < arr.length - 1 ? "8px" : 0,
                }}>
                  <span style={{ fontFamily: F, fontWeight: 500, fontSize: "clamp(13px,1.2vw,14px)", color: C.charcoal }}>{doc}</span>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: "12px", color: C.green, letterSpacing: "0.04em" }}>✓ Verified</span>
                </div>
              ))}
            </div>
          </Card>
        )}

      </div>
    </main>
  );
}
