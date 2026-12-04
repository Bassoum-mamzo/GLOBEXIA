"use client";
import { TrendingUp, Globe, BarChart2, Activity, ArrowUpRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const kpis = [
  { label: "Active Markets", value: "1,240", change: "+18", icon: Globe, color: "#3B82F6" },
  { label: "Total Opportunities", value: "24.7K", change: "+342", icon: TrendingUp, color: "#10B981" },
  { label: "Market Volume", value: "$4.8T", change: "+12%", icon: BarChart2, color: "#06B6D4" },
  { label: "Active Signals", value: "8,920", change: "+127", icon: Activity, color: "#F59E0B" },
];

const quarterlyData = [
  { quarter: "Q1 2025", africa: 42, europe: 78, asia: 95, americas: 65 },
  { quarter: "Q2 2025", africa: 62, europe: 90, asia: 98, americas: 75 },
  { quarter: "Q3 2025", africa: 85, europe: 88, asia: 108, americas: 92 },
  { quarter: "Q4 2025", africa: 102, europe: 110, asia: 130, americas: 105 },
  { quarter: "Q1 2026", africa: 118, europe: 118, asia: 142, americas: 112 },
  { quarter: "Q2 2026", africa: 135, europe: 125, asia: 155, americas: 120 },
];

const topSectors = [
  { name: "Technology & Digital", growth: "+34%", volume: "$820B" },
  { name: "Agriculture & Food", growth: "+28%", volume: "$640B" },
  { name: "Energy & Resources", growth: "+25%", volume: "$1.2T" },
  { name: "Manufacturing", growth: "+19%", volume: "$480B" },
  { name: "Logistics & Trade", growth: "+22%", volume: "$320B" },
  { name: "Financial Services", growth: "+31%", volume: "$560B" },
];

const topAfricanMarkets = [
  { country: "🇳🇬 Nigeria", gdp: "$477B", trade: "$85B", opportunities: 2847, trend: "+12%" },
  { country: "🇿🇦 South Africa", gdp: "$419B", trade: "$78B", opportunities: 1923, trend: "+8%" },
  { country: "🇪🇬 Egypt", gdp: "$396B", trade: "$72B", opportunities: 1654, trend: "+15%" },
  { country: "🇲🇦 Morocco", gdp: "$134B", trade: "$54B", opportunities: 1123, trend: "+11%" },
  { country: "🇪🇹 Ethiopia", gdp: "$111B", trade: "$22B", opportunities: 1245, trend: "+19%" },
];

export default function MarketsPage() {
  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Global Markets</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Real-time market intelligence across 194 countries</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {kpis.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3">
              <span style={{ color: C.muted, fontSize: 13 }}>{label}</span>
              <div className="p-2 rounded-lg" style={{ background: color + "22" }}><Icon size={18} style={{ color }} /></div>
            </div>
            <div className="text-2xl font-bold mb-1">{value}</div>
            <div className="flex items-center gap-1 text-xs" style={{ color: C.success }}><ArrowUpRight size={12} />{change} this month</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Bar Chart */}
        <div className="col-span-2 p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Quarterly Market Activity by Region</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={quarterlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="quarter" tick={{ fill: C.muted, fontSize: 11 }} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
              <Legend wrapperStyle={{ color: C.muted }} />
              <Bar dataKey="africa" name="Africa" fill={C.success} radius={[3, 3, 0, 0]} />
              <Bar dataKey="europe" name="Europe" fill={C.primary} radius={[3, 3, 0, 0]} />
              <Bar dataKey="asia" name="Asia" fill={C.cyan} radius={[3, 3, 0, 0]} />
              <Bar dataKey="americas" name="Americas" fill={C.warning} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Sectors */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Top Sectors by Growth</h3>
          <div className="flex flex-col gap-3">
            {topSectors.map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2" style={{ borderBottom: `1px solid ${C.border}` }}>
                <div>
                  <div className="text-sm font-medium">{s.name}</div>
                  <div className="text-xs mt-1" style={{ color: C.muted }}>{s.volume}</div>
                </div>
                <span className="text-sm font-bold" style={{ color: C.success }}>{s.growth}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top African Markets Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
          <h3 className="font-semibold">Top African Markets</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Country", "GDP", "Trade Volume", "Opportunities", "Trend"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {topAfricanMarkets.map((m, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{m.country}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{m.gdp}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{m.trade}</td>
                <td className="px-5 py-3"><span style={{ color: C.primary, fontWeight: 600 }}>{m.opportunities.toLocaleString()}</span></td>
                <td className="px-5 py-3"><span style={{ color: C.success, fontWeight: 600 }}>{m.trend}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
