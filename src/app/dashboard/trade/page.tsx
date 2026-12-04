"use client";
import { TrendingUp, Globe, ArrowUpRight, Zap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const tradeByRegion = [
  { region: "West Africa", imports: 42, exports: 68 },
  { region: "North Africa", imports: 55, exports: 48 },
  { region: "East Africa", imports: 38, exports: 52 },
  { region: "Southern Africa", imports: 62, exports: 71 },
  { region: "Central Africa", imports: 28, exports: 35 },
];

const COUNTRY_PROFILES = [
  { country: "🇳🇬 Nigeria", exports: "$58B", imports: "$27B", balance: "+$31B", topProduct: "Crude Oil", partners: "China, India, USA" },
  { country: "🇿🇦 South Africa", exports: "$92B", imports: "$78B", balance: "+$14B", topProduct: "Platinum", partners: "China, Germany, UK" },
  { country: "🇪🇬 Egypt", exports: "$45B", imports: "$72B", balance: "-$27B", topProduct: "Natural Gas", partners: "USA, Italy, Spain" },
  { country: "🇲🇦 Morocco", exports: "$38B", imports: "$54B", balance: "-$16B", topProduct: "Phosphates", partners: "Spain, France, India" },
  { country: "🇪🇹 Ethiopia", exports: "$4.2B", imports: "$18B", balance: "-$13.8B", topProduct: "Coffee", partners: "China, Saudi Arabia, India" },
];

const OPPORTUNITIES = [
  { title: "Zero-tariff expansion — cereals & legumes", value: "$340M", countries: 12, score: 94 },
  { title: "AfCFTA corridor — electronics components", value: "$820M", countries: 8, score: 91 },
  { title: "Intra-Africa textile trade route", value: "$210M", countries: 15, score: 88 },
  { title: "East Africa food processing exports", value: "$450M", countries: 6, score: 86 },
  { title: "North-West Africa pharmaceutical trade", value: "$190M", countries: 9, score: 82 },
];

export default function TradePage() {
  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Trade Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Import/export flows, AfCFTA opportunities & trade profiles</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total African Trade", value: "$1.08T", icon: Globe, color: C.primary },
          { label: "Intra-Africa Trade", value: "$214B", icon: TrendingUp, color: C.success },
          { label: "AfCFTA Members", value: "54", icon: Zap, color: C.warning },
          { label: "Trade Routes Mapped", value: "3,420", icon: ArrowUpRight, color: C.cyan },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3"><span style={{ color: C.muted, fontSize: 13 }}>{label}</span><Icon size={18} style={{ color }} /></div>
            <div className="text-2xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Trade Chart */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Import/Export by Region ($B)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={tradeByRegion}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="region" tick={{ fill: C.muted, fontSize: 10 }} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
              <Legend wrapperStyle={{ color: C.muted }} />
              <Bar dataKey="imports" name="Imports" fill={C.danger} radius={[3, 3, 0, 0]} />
              <Bar dataKey="exports" name="Exports" fill={C.success} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AfCFTA */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg" style={{ background: C.warning + "22" }}><Zap size={18} style={{ color: C.warning }} /></div>
            <div>
              <h3 className="font-semibold">AfCFTA Opportunities</h3>
              <p className="text-xs" style={{ color: C.muted }}>African Continental Free Trade Area</p>
            </div>
          </div>
          {OPPORTUNITIES.map((o, i) => (
            <div key={i} className="py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
              <div className="flex items-start justify-between mb-1">
                <span className="text-sm font-medium flex-1 mr-2">{o.title}</span>
                <span className="text-sm font-bold" style={{ color: C.success }}>{o.value}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: C.muted }}>{o.countries} countries</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 rounded-full" style={{ background: C.border }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${o.score}%`, background: C.warning }} />
                  </div>
                  <span className="text-xs font-bold" style={{ color: C.warning }}>{o.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Country Profiles */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
          <h3 className="font-semibold">Country Trade Profiles</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Country", "Total Exports", "Total Imports", "Trade Balance", "Top Product", "Top Partners"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {COUNTRY_PROFILES.map((c, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{c.country}</td>
                <td className="px-5 py-3 font-semibold" style={{ color: C.success }}>{c.exports}</td>
                <td className="px-5 py-3 font-semibold" style={{ color: C.danger }}>{c.imports}</td>
                <td className="px-5 py-3 font-bold" style={{ color: c.balance.startsWith("+") ? C.success : C.danger }}>{c.balance}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{c.topProduct}</span></td>
                <td className="px-5 py-3 text-xs" style={{ color: C.muted }}>{c.partners}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
