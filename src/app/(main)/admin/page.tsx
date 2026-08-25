"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Building, 
  Wallet, 
  Users, 
  FileText, 
  Settings,
  BarChart,
  LogOut,
  Bell,
  Menu,
  X
} from "lucide-react";

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "properties", label: "Properties", icon: Building },
    { id: "plans", label: "Investment Plans", icon: Wallet },
    { id: "users", label: "Users", icon: Users },
    { id: "applications", label: "Applications", icon: FileText },
    { id: "analytics", label: "Analytics", icon: BarChart },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Mock admin data
  const stats = {
    totalProperties: 12,
    activeProperties: 8,
    totalUsers: 156,
    pendingApplications: 23,
    totalInvestments: 45000000,
    activeInvestments: 89,
  };

  return (
    <div className="min-h-screen bg-dna-ivory">
      {/* Header */}
      <header className="bg-dna-black text-dna-white px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-dna-dark rounded-lg"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <h1 className="text-xl font-bold">DNA Investment Admin</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-dna-dark rounded-full">
            <Bell className="w-6 h-6" />
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-dna-dark hover:bg-dna-charcoal rounded-lg">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-dna-black text-dna-white transform transition-transform duration-300 ease-in-out ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } pt-20`}
        >
          <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? "bg-dna-gold text-dna-black"
                    : "hover:bg-dna-dark"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-dna-black">Dashboard Overview</h2>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 border border-dna-light">
                  <div className="flex items-center justify-between mb-4">
                    <Building className="w-8 h-8 text-dna-gold" />
                    <span className="text-xs text-dna-gray">Total Properties</span>
                  </div>
                  <p className="text-3xl font-bold text-dna-black">{stats.totalProperties}</p>
                  <p className="text-sm text-dna-gray mt-1">{stats.activeProperties} active</p>
                </div>

                <div className="bg-white p-6 border border-dna-light">
                  <div className="flex items-center justify-between mb-4">
                    <Users className="w-8 h-8 text-dna-gold" />
                    <span className="text-xs text-dna-gray">Total Users</span>
                  </div>
                  <p className="text-3xl font-bold text-dna-black">{stats.totalUsers}</p>
                  <p className="text-sm text-dna-gray mt-1">{stats.pendingApplications} pending applications</p>
                </div>

                <div className="bg-white p-6 border border-dna-light">
                  <div className="flex items-center justify-between mb-4">
                    <Wallet className="w-8 h-8 text-dna-gold" />
                    <span className="text-xs text-dna-gray">Total Investments</span>
                  </div>
                  <p className="text-3xl font-bold text-dna-black">
                    ₹{(stats.totalInvestments / 10000000).toFixed(1)}Cr
                  </p>
                  <p className="text-sm text-dna-gray mt-1">{stats.activeInvestments} active</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-dna-light p-6">
                <h3 className="text-xl font-bold text-dna-black mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link href="/admin/properties/new" className="btn-primary text-center">
                    Add Property
                  </Link>
                  <Link href="/admin/plans/new" className="btn-primary text-center">
                    Add Investment Plan
                  </Link>
                  <Link href="/admin/applications" className="btn-primary text-center">
                    Review Applications
                  </Link>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white border border-dna-light p-6">
                <h3 className="text-xl font-bold text-dna-black mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { action: "New investment application", user: "John Doe", time: "2 hours ago" },
                    { action: "Property updated", user: "Admin", time: "5 hours ago" },
                    { action: "User registered", user: "Jane Smith", time: "1 day ago" },
                    { action: "KYC approved", user: "Mike Johnson", time: "2 days ago" },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-dna-ivory">
                      <div>
                        <p className="font-medium text-dna-black">{activity.action}</p>
                        <p className="text-sm text-dna-gray">{activity.user}</p>
                      </div>
                      <span className="text-sm text-dna-gray">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Properties Tab */}
          {activeTab === "properties" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-dna-black">Properties</h2>
                <Link href="/admin/properties/new" className="btn-primary">
                  Add Property
                </Link>
              </div>
              <div className="bg-white border border-dna-light p-6">
                <p className="text-dna-gray">Property management interface - CRUD operations for properties</p>
              </div>
            </div>
          )}

          {/* Plans Tab */}
          {activeTab === "plans" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-dna-black">Investment Plans</h2>
                <Link href="/admin/plans/new" className="btn-primary">
                  Add Plan
                </Link>
              </div>
              <div className="bg-white border border-dna-light p-6">
                <p className="text-dna-gray">Investment plan management - Configure plans, returns, and terms</p>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-dna-black">Users</h2>
              <div className="bg-white border border-dna-light p-6">
                <p className="text-dna-gray">User management - View users, KYC status, and investment history</p>
              </div>
            </div>
          )}

          {/* Applications Tab */}
          {activeTab === "applications" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-dna-black">Investment Applications</h2>
              <div className="bg-white border border-dna-light p-6">
                <p className="text-dna-gray">Application management - Review, approve, or reject investment applications</p>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-dna-black">Analytics</h2>
              <div className="bg-white border border-dna-light p-6">
                <p className="text-dna-gray">Analytics dashboard - Investment trends, user growth, and performance metrics</p>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-dna-black">Settings</h2>
              <div className="bg-white border border-dna-light p-6">
                <p className="text-dna-gray">System settings - Configure platform settings, calculation rules, and content</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
