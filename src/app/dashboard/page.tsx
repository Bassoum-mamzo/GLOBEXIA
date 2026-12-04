"use client";

import { Globe, Building2, Users, Truck, TrendingUp, Lightbulb, Activity, FileText, ArrowUpRight, Sparkles, AlertTriangle, Search, Bot, Database } from "lucide-react";
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { kpiData, marketActivityData, tradeFlowData, opportunitiesData, aiInsights, activityFeed } from "@/data/demo";

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Globe, Building2, Users, Truck, TrendingUp, Lightbulb, Activity, FileText,
};

const insightColors: Record<string, { bg: string; color: string; icon: React.ComponentType<{ size?: number; color?: string }> }> = {
  opportunity: { bg: "rgba(16,185,129,0.1)", color: "#10B981", icon: Lightbulb },
  trend: { bg: "rgba(59,130,246,0.1)", color: "#3B82F6", icon: TrendingUp },
  risk: { bg: "rgba(239,68,68,0.1)", color: "#EF4444", icon: AlertTriangle },
};

const feedIcons: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  search: Search, alert: AlertTriangle, report: FileText, agent: Bot, monitor: Activity, data: Database,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold" style={{ color: "#F8FAFC" }}>Global Intelligence Overview</h1>
            <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}>DEMO DATA</span>
          </div>
          <p className="text-sm" style={{ color: "#94A3B8" }}>Your worldwide business intelligence command center · Simulated data for demonstration</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-all"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3B82F6" }}>
            <Sparkles size={14} /> AI Briefing
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-all"
            style={{ background: "linear-gradient(135deg, #3B82F6, #06B6D4)", color: "white" }}>
            <FileText size={14} /> Export Report
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-4">
        {kpiData.map((kpi) => {
          const Icon = iconMap[kpi.icon] || Globe;
          return (
            <div key={kpi.label} className="p-4 rounded-xl transition-all hover:scale-105 cursor-default"
              style={{ background: "#111C2E", border: "1px solid #23324A" }}>
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg" style={{ background: "rgba(59,130,246,0.1)" }}>
                  <Icon size={18} color="#3B82F6" />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>
                  <ArrowUpRight size={10} />{kpi.change}
                </span>
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: "#F8FAFC" }}>{kpi.value}</div>
              <div className="text-xs" style={{ color: "#94A3B8" }}>{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Market Activity */}
        <div className="col-span-2 p-5 rounded-xl" style={{ background: "#111C2E", border: "1px solid #23324A" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold" style={{ color: "#F8FAFC" }}>Global Market Activity</h2>
              <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>Commercial activity index by region · 2026</p>
            </div>
            <span className="text-xs px-2 py-1 rounded" style={{ background: "rgba(245,158,11,0.1)", color: "#F59E0B" }}>DEMO</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={marketActivityData}>
              <defs>
                {[["africa", "#10B981"], ["asia", "#3B82F6"], ["europe", "#8B5CF6"]].map(([key, color]) => (
                  <linearGradient key={key} id={key} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#23324A" />
              <XAxis dataKey="month" stroke="#94A3B8" tick={{ fontSize: 11, fill: "#94A3B8" }} />
              <YAxis stroke="#94A3B8" tick={{ fontSize: 11, fill: "#94A3B8" }} />
              <Tooltip contentStyle={{ background: "#111C2E", border: "1px solid #23324A", borderRadius: 8, color: "#F8FAFC" }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
              <Area type="monotone" dataKey="africa" stroke="#10B981" fill="url(#africa)" strokeWidth={2} name="Africa" />
              <Area type="monotone" dataKey="asia" stroke="#3B82F6" fill="url(#asia)" strokeWidth={2} name="Asia" />
              <Area type="monotone" dataKey="europe" stroke="#8B5CF6" fill="url(#europe)" strokeWidth={2} name="Europe" />
              <Area type="monotone" dataKey="americas" stroke="#F59E0B" fill="none" strokeWidth={2} name="Americas" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Trade Flow */}
        <div className="p-5 rounded-xl" style={{ background: "#111C2E", border: "1px solid #23324A" }}>
          <h2 className="font-semibold mb-1" style={{ color: "#F8FAFC" }}>Trade Flow</h2>
          <p className="text-xs mb-4" style={{ color: "#94A3B8" }}>Distribution by region</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={tradeFlowData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {tradeFlowData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#111C2E", border: "1px solid #23324A", borderRadius: 8, color: "#F8FAFC" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {tradeFlowData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  <span style={{ color: "#94A3B8" }}>{item.name}</span>
                </div>
                <span style={{ color: "#F8FAFC" }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunities Table */}
      <div className="rounded-xl" style={{ background: "#111C2E", border: "1px solid #23324A" }}>
        <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid #23324A" }}>
          <div>
            <h2 className="font-semibold" style={{ color: "#F8FAFC" }}>Top Business Opportunities</h2>
            <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>AI-detected · Simulated demo data · Not real commercial data</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid #23324A" }}>
                {["Company", "Country", "Sector", "Opportunity Type", "Match Score", "Confidence", "Updated"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: "#94A3B8" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {opportunitiesData.map((row, i) => (
                <tr key={i} className="cursor-pointer transition-colors" style={{ borderBottom: "1px solid #23324A" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                  <td className="px-5 py-3 text-sm font-medium" style={{ color: "#F8FAFC" }}>{row.company}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>{row.country}</td>
                  <td className="px-5 py-3"><span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", color: "#3B82F6" }}>{row.sector}</span></td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>{row.type}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 rounded-full" style={{ width: 60, background: "#23324A" }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${row.score}%`, background: row.score > 90 ? "#10B981" : "#3B82F6" }} />
                      </div>
                      <span className="text-xs font-semibold" style={{ color: row.score > 90 ? "#10B981" : "#3B82F6" }}>{row.score}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs px-2 py-1 rounded-full font-medium"
                      style={{ background: row.confidence === "High" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)", color: row.confidence === "High" ? "#10B981" : "#F59E0B" }}>
                      {row.confidence}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs" style={{ color: "#94A3B8" }}>{row.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* AI Insights */}
        <div className="rounded-xl" style={{ background: "#111C2E", border: "1px solid #23324A" }}>
          <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid #23324A" }}>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg" style={{ background: "rgba(6,182,212,0.1)" }}><Sparkles size={14} color="#06B6D4" /></div>
              <div>
                <h2 className="font-semibold text-sm" style={{ color: "#F8FAFC" }}>Recent AI Insights</h2>
                <p className="text-xs" style={{ color: "#94A3B8" }}>Simulated AI-generated intelligence</p>
              </div>
            </div>
            <span className="text-xs px-2 py-1 rounded-full animate-pulse" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>● Live Demo</span>
          </div>
          <div className="p-4 space-y-3">
            {aiInsights.map((insight, i) => {
              const cfg = insightColors[insight.type];
              const Icon = cfg.icon;
              return (
                <div key={i} className="flex gap-3">
                  <div className="p-1.5 rounded-lg h-fit mt-0.5" style={{ background: cfg.bg }}><Icon size={12} color={cfg.color} /></div>
                  <div className="flex-1">
                    <p className="text-xs leading-relaxed" style={{ color: "#CBD5E1" }}>{insight.text}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs" style={{ color: "#94A3B8" }}>{insight.time}</span>
                      <span className="text-xs font-medium" style={{ color: cfg.color }}>Confidence: {insight.confidence}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="rounded-xl" style={{ background: "#111C2E", border: "1px solid #23324A" }}>
          <div className="p-4" style={{ borderBottom: "1px solid #23324A" }}>
            <h2 className="font-semibold text-sm" style={{ color: "#F8FAFC" }}>Global Activity Feed</h2>
            <p className="text-xs" style={{ color: "#94A3B8" }}>Recent searches, analyses and alerts</p>
          </div>
          <div className="p-4 space-y-3">
            {activityFeed.map((item, i) => {
              const Icon = feedIcons[item.type] || Activity;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="p-1.5 rounded-lg h-fit mt-0.5" style={{ background: "rgba(59,130,246,0.08)" }}><Icon size={12} color="#3B82F6" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium" style={{ color: "#94A3B8" }}>{item.action}</div>
                    <p className="text-xs truncate" style={{ color: "#F8FAFC" }}>{item.target}</p>
                    <span className="text-xs" style={{ color: "#94A3B8" }}>{item.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
