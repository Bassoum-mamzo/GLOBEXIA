"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Globe, Search, TrendingUp, Users, ShoppingCart,
  Truck, ArrowLeftRight, BarChart2, Store, Megaphone, LineChart,
  DollarSign, Package, Link2, Lightbulb, AlertTriangle, Activity,
  Bot, Map, FileText, Bell, Briefcase, Database, Code,
  Settings, ChevronDown, ChevronRight, Zap
} from "lucide-react";

const navGroups = [
  {
    label: "Command Center",
    items: [
      { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
      { icon: Globe, label: "Global Intelligence", href: "/dashboard/global-intelligence" },
      { icon: Search, label: "Global Search", href: "/dashboard/global-search" },
      { icon: Map, label: "Intelligence Map", href: "/dashboard/intelligence-map" },
    ],
  },
  {
    label: "Market Intelligence",
    items: [
      { icon: TrendingUp, label: "Global Markets", href: "/dashboard/markets" },
      { icon: Store, label: "E-commerce Intelligence", href: "/dashboard/ecommerce" },
      { icon: Megaphone, label: "Advertising Intelligence", href: "/dashboard/advertising" },
      { icon: LineChart, label: "SEO Intelligence", href: "/dashboard/seo" },
    ],
  },
  {
    label: "Business Intelligence",
    items: [
      { icon: Users, label: "Customer Intelligence", href: "/dashboard/customers" },
      { icon: ShoppingCart, label: "Buyer Finder", href: "/dashboard/buyers" },
      { icon: Truck, label: "Supplier Finder", href: "/dashboard/suppliers" },
      { icon: ArrowLeftRight, label: "Importer & Exporter", href: "/dashboard/trade-finder" },
      { icon: BarChart2, label: "Competitor Intelligence", href: "/dashboard/competitors" },
    ],
  },
  {
    label: "Financial & Trade",
    items: [
      { icon: DollarSign, label: "Financial Intelligence", href: "/dashboard/finance" },
      { icon: Package, label: "Trade Intelligence", href: "/dashboard/trade" },
      { icon: Link2, label: "Supply Chain", href: "/dashboard/supply-chain" },
    ],
  },
  {
    label: "AI & Opportunities",
    items: [
      { icon: Lightbulb, label: "Opportunity Finder", href: "/dashboard/opportunities" },
      { icon: AlertTriangle, label: "Risk Intelligence", href: "/dashboard/risk" },
      { icon: Activity, label: "Trend Intelligence", href: "/dashboard/trends" },
      { icon: Bot, label: "AI Agents", href: "/dashboard/ai-agents" },
    ],
  },
  {
    label: "Operations",
    items: [
      { icon: FileText, label: "Reports", href: "/dashboard/reports" },
      { icon: Bell, label: "Monitoring & Alerts", href: "/dashboard/alerts" },
      { icon: Briefcase, label: "CRM & Sales Pipeline", href: "/dashboard/crm" },
      { icon: Database, label: "Data Explorer", href: "/dashboard/data-explorer" },
      { icon: Code, label: "API & Developers", href: "/dashboard/api" },
      { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (label: string) =>
    setCollapsed((prev) => ({ ...prev, [label]: !prev[label] }));

  return (
    <aside
      className="fixed left-0 top-0 h-screen w-64 flex flex-col z-30 overflow-y-auto"
      style={{ background: "#0C1423", borderRight: "1px solid #23324A" }}
    >
      {/* Logo */}
      <div className="px-4 py-5" style={{ borderBottom: "1px solid #23324A" }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm"
            style={{ background: "linear-gradient(135deg, #3B82F6, #06B6D4)", color: "white" }}>
            GX
          </div>
          <div>
            <div className="text-sm font-black tracking-wider" style={{ color: "#F8FAFC" }}>GLOBEXIA</div>
            <div className="text-xs" style={{ color: "#94A3B8" }}>Intelligence Platform</div>
          </div>
        </div>
        <div className="text-xs px-2 py-1 rounded text-center font-semibold"
          style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}>
          ⚡ DEMO MODE
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-2">
            <button onClick={() => toggle(group.label)}
              className="w-full flex items-center justify-between px-2 py-1.5 rounded mb-1 text-left transition-colors hover:bg-white/5"
              style={{ color: "#94A3B8" }}>
              <span className="text-xs font-semibold uppercase tracking-widest">{group.label}</span>
              {collapsed[group.label] ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
            </button>
            {!collapsed[group.label] && (
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                      style={{
                        background: active ? "rgba(59,130,246,0.15)" : "transparent",
                        color: active ? "#3B82F6" : "#94A3B8",
                        border: active ? "1px solid rgba(59,130,246,0.3)" : "1px solid transparent",
                      }}>
                      <item.icon size={15} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-4 py-4" style={{ borderTop: "1px solid #23324A" }}>
        <div className="flex items-center gap-2 p-3 rounded-lg cursor-pointer hover:bg-white/5 transition-colors">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: "linear-gradient(135deg, #3B82F6, #06B6D4)", color: "white" }}>D</div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium" style={{ color: "#F8FAFC" }}>Demo User</div>
            <div className="text-xs" style={{ color: "#94A3B8" }}>Pro Plan · Demo</div>
          </div>
          <Zap size={14} style={{ color: "#F59E0B" }} />
        </div>
      </div>
    </aside>
  );
}
