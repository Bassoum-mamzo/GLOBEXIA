"use client";
import { TrendingUp, Zap, BarChart2, ArrowUpRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const trendData = [
  { week: "W1", fintech: 45, agritech: 32, ecommerce: 68, cleanenergy: 28 },
  { week: "W2", fintech: 52, agritech: 38, ecommerce: 72, cleanenergy: 35 },
  { week: "W3", fintech: 48, agritech: 42, ecommerce: 78, cleanenergy: 40 },
  { week: "W4", fintech: 61, agritech: 47, ecommerce: 82, cleanenergy: 48 },
  { week: "W5", fintech: 70, agritech: 52, ecommerce: 88, cleanenergy: 55 },
  { week: "W6", fintech: 78, agritech: 58, ecommerce: 94, cleanenergy: 62 },
];

const HOT_TRENDS = [
  { trend: "Mobile Money Expansion", sector: "Fintech", growth: "+42%", countries: 18, score: 96 },
  { trend: "Solar Mini-Grid Deployment", sector: "Energy", growth: "+38%", countries: 24, score: 94 },
  { trend: "D2C E-commerce Africa", sector: "E-commerce", growth: "+55%", countries: 12, score: 92 },
  { trend: "AgriTech SaaS for Smallholders", sector: "Agriculture", growth: "+31%", countries: 15, score: 90 },
  { trend: "Africa Logistics Automation", sector: "Logistics", growth: "+28%", countries: 9, score: 87 },
  { trend: "Green Hydrogen Projects", sector: "Energy", growth: "+67%", countries: 6, score: 85 },
];

export default function TrendsPage() {
  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Trend Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Emerging trends, sector momentum & market signals</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Active Trends", value: "1,240", icon: TrendingUp, color: C.primary },
          { label: "Emerging Signals", value: "342", icon: Zap, color: C.warning },
          { label: "Sectors Analyzed", value: "48", icon: BarChart2, color: C.success },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3"><span style={{ color: C.muted, fontSize: 13 }}>{label}</span><Icon size={18} style={{ color }} /></div>
            <div className="text-2xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="p-5 rounded-xl mb-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <h3 className="font-semibold mb-4">Sector Trend Momentum — 6 Weeks</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="week" tick={{ fill: C.muted, fontSize: 11 }} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} />
            <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
            <Legend wrapperStyle={{ color: C.muted }} />
            <Line type="monotone" dataKey="fintech" name="FinTech" stroke={C.primary} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="agritech" name="AgriTech" stroke={C.success} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="ecommerce" name="E-commerce" stroke={C.cyan} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="cleanenergy" name="Clean Energy" stroke={C.warning} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}><h3 className="font-semibold">Hottest Trends Right Now</h3></div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Trend", "Sector", "Growth", "Countries", "Score"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {HOT_TRENDS.map((t, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{t.trend}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{t.sector}</span></td>
                <td className="px-5 py-3 font-bold" style={{ color: C.success }}><div className="flex items-center gap-1"><ArrowUpRight size={12} />{t.growth}</div></td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{t.countries} countries</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full" style={{ background: C.border }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${t.score}%`, background: C.success }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: C.success }}>{t.score}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
