"use client";
import { useState } from "react";
import { Lightbulb, ArrowUpRight, Filter } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const ALL_OPPS = [
  { type: "Export", country: "Nigeria", sector: "Agriculture", roi: "42%", score: 96 },
  { type: "Partnership", country: "Kenya", sector: "Technology", roi: "38%", score: 94 },
  { type: "Import", country: "Egypt", sector: "Manufacturing", roi: "29%", score: 91 },
  { type: "Distribution", country: "Morocco", sector: "FMCG", roi: "35%", score: 89 },
  { type: "Export", country: "Ghana", sector: "Mining", roi: "48%", score: 88 },
  { type: "Partnership", country: "Ethiopia", sector: "Agriculture", roi: "31%", score: 86 },
  { type: "Import", country: "Senegal", sector: "Food & Bev.", roi: "27%", score: 84 },
  { type: "Export", country: "South Africa", sector: "Finance", roi: "55%", score: 83 },
  { type: "Distribution", country: "Tanzania", sector: "Logistics", roi: "24%", score: 81 },
  { type: "Partnership", country: "Angola", sector: "Energy", roi: "62%", score: 80 },
  { type: "Export", country: "Côte d'Ivoire", sector: "Agriculture", roi: "37%", score: 78 },
  { type: "Import", country: "Cameroon", sector: "Manufacturing", roi: "22%", score: 75 },
];

const pieData = [
  { name: "Export", value: ALL_OPPS.filter(o => o.type === "Export").length, color: C.success },
  { name: "Partnership", value: ALL_OPPS.filter(o => o.type === "Partnership").length, color: C.primary },
  { name: "Import", value: ALL_OPPS.filter(o => o.type === "Import").length, color: C.warning },
  { name: "Distribution", value: ALL_OPPS.filter(o => o.type === "Distribution").length, color: C.cyan },
];

const TYPES = ["All", "Export", "Import", "Partnership", "Distribution"];
const SECTORS = ["All", "Agriculture", "Technology", "Manufacturing", "Mining", "Finance", "Energy", "FMCG", "Logistics", "Food & Bev."];

export default function OpportunitiesPage() {
  const [typeFilter, setTypeFilter] = useState("All");
  const [sectorFilter, setSectorFilter] = useState("All");

  const filtered = ALL_OPPS.filter(o =>
    (typeFilter === "All" || o.type === typeFilter) &&
    (sectorFilter === "All" || o.sector === sectorFilter)
  );

  const typeColor = (t: string) => ({ Export: C.success, Partnership: C.primary, Import: C.warning, Distribution: C.cyan }[t] || C.muted);
  const scoreColor = (s: number) => s >= 90 ? C.success : s >= 85 ? C.primary : C.warning;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Opportunity Finder</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>AI-powered discovery of high-ROI business opportunities</span>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Opportunities", value: "24.7K", icon: Lightbulb, color: C.warning },
          { label: "High ROI (>40%)", value: "3,240", icon: ArrowUpRight, color: C.success },
          { label: "New This Week", value: "342", icon: ArrowUpRight, color: C.primary },
          { label: "Countries", value: "54", icon: ArrowUpRight, color: C.cyan },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3"><span style={{ color: C.muted, fontSize: 13 }}>{label}</span><Icon size={18} style={{ color }} /></div>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Pie Chart */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-3">By Opportunity Type</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
              <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Opportunities */}
        <div className="col-span-2 p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Top Opportunities by Score</h3>
          {ALL_OPPS.slice(0, 6).map((o, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5" style={{ borderBottom: `1px solid ${C.border}` }}>
              <span className="text-xs font-bold w-5 text-center" style={{ color: C.muted }}>#{i + 1}</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: typeColor(o.type) + "22", color: typeColor(o.type) }}>{o.type}</span>
              <span className="flex-1 text-sm">{o.country} — {o.sector}</span>
              <span className="text-xs font-bold" style={{ color: C.success }}>ROI {o.roi}</span>
              <div className="flex items-center gap-2 w-24">
                <div className="flex-1 h-1.5 rounded-full" style={{ background: C.border }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${o.score}%`, background: scoreColor(o.score) }} />
                </div>
                <span className="text-xs font-bold w-8 text-right" style={{ color: scoreColor(o.score) }}>{o.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters + Table */}
      <div className="flex flex-wrap gap-3 mb-4 p-3 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <Filter size={15} style={{ color: C.muted, marginTop: 3 }} />
        {TYPES.map(t => <button key={t} onClick={() => setTypeFilter(t)} className="px-3 py-1 rounded-full text-xs" style={{ background: typeFilter === t ? C.primary + "33" : "transparent", color: typeFilter === t ? C.primary : C.muted, border: `1px solid ${typeFilter === t ? C.primary : C.border}` }}>{t}</button>)}
        <div style={{ width: 1, background: C.border }} />
        {SECTORS.map(s => <button key={s} onClick={() => setSectorFilter(s)} className="px-3 py-1 rounded-full text-xs" style={{ background: sectorFilter === s ? C.warning + "33" : "transparent", color: sectorFilter === s ? C.warning : C.muted, border: `1px solid ${sectorFilter === s ? C.warning : C.border}` }}>{s}</button>)}
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Type", "Country", "Sector", "Est. ROI", "Score"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((o, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: typeColor(o.type) + "22", color: typeColor(o.type) }}>{o.type}</span></td>
                <td className="px-5 py-3 font-medium">{o.country}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{o.sector}</td>
                <td className="px-5 py-3 font-bold" style={{ color: C.success }}>{o.roi}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full" style={{ background: C.border }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${o.score}%`, background: scoreColor(o.score) }} />
                    </div>
                    <span className="font-bold text-xs" style={{ color: scoreColor(o.score) }}>{o.score}</span>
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
