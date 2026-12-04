"use client";
import { useState } from "react";
import { FileText, Download, Play, BarChart2, Users, TrendingUp, DollarSign, Bot, Target, Clock, CheckCircle } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const REPORT_TYPES = [
  { type: "Market Research", icon: BarChart2, color: "#3B82F6", desc: "Comprehensive market sizing, trends & competitive landscape" },
  { type: "Buyer Discovery", icon: Users, color: "#10B981", desc: "Qualified buyer lists with contact data & match scoring" },
  { type: "Trade Reports", icon: TrendingUp, color: "#06B6D4", desc: "Import/export flows, tariffs & trade opportunity analysis" },
  { type: "Financial", icon: DollarSign, color: "#F59E0B", desc: "Financial health scores, ROI projections & risk assessment" },
  { type: "AI Intelligence", icon: Bot, color: "#8B5CF6", desc: "AI-generated insights, predictions & strategic recommendations" },
  { type: "Competitor", icon: Target, color: "#EF4444", desc: "Competitor profiling, strategy analysis & benchmarking" },
];

const RECENT_REPORTS = [
  { name: "West Africa Market Analysis Q4 2026", type: "Market Research", pages: 48, generated: "2h ago", status: "Ready" },
  { name: "Nigeria Buyer Discovery — Textiles", type: "Buyer Discovery", pages: 32, generated: "5h ago", status: "Ready" },
  { name: "AfCFTA Trade Opportunity Report", type: "Trade Reports", pages: 56, generated: "1d ago", status: "Ready" },
  { name: "East Africa Competitor Intelligence", type: "Competitor", pages: 28, generated: "1d ago", status: "Ready" },
  { name: "Morocco Investment ROI Analysis", type: "Financial", pages: 24, generated: "2d ago", status: "Ready" },
  { name: "AI Market Trends — Sub-Saharan 2027", type: "AI Intelligence", pages: 36, generated: "3d ago", status: "Ready" },
];

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [generated, setGenerated] = useState<string[]>([]);

  const generate = (type: string) => {
    setGenerating(type);
    setTimeout(() => { setGenerating(null); setGenerated(prev => [...prev, type]); }, 2200);
  };

  const typeColor = (t: string) => REPORT_TYPES.find(r => r.type === t)?.color || C.muted;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Reports Center</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Generate AI-powered reports in seconds</span>
      </div>

      {/* Report Type Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {REPORT_TYPES.map(({ type, icon: Icon, color, desc }) => (
          <div key={type} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-xl" style={{ background: color + "22" }}><Icon size={22} style={{ color }} /></div>
              {generated.includes(type) && <CheckCircle size={16} style={{ color: C.success }} />}
            </div>
            <h3 className="font-semibold mb-2">{type}</h3>
            <p className="text-sm mb-4" style={{ color: C.muted }}>{desc}</p>
            <div className="flex gap-2">
              <button onClick={() => generate(type)} disabled={generating === type} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium" style={{ background: color, color: "#fff", opacity: generating === type ? 0.7 : 1 }}>
                {generating === type ? <><Clock size={13} className="animate-spin" /> Generating...</> : <><Play size={13} /> Generate</>}
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm" style={{ background: C.border, color: C.muted }}>
                <Download size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Reports */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: `1px solid ${C.border}` }}>
          <h3 className="font-semibold">Recent Reports</h3>
          <span className="text-sm" style={{ color: C.muted }}>{RECENT_REPORTS.length} reports available</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Report Name", "Type", "Pages", "Generated", "Status", "Action"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {RECENT_REPORTS.map((r, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3"><div className="flex items-center gap-2"><FileText size={14} style={{ color: typeColor(r.type) }} /><span className="font-medium">{r.name}</span></div></td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: typeColor(r.type) + "22", color: typeColor(r.type) }}>{r.type}</span></td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{r.pages} pages</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{r.generated}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: C.success + "22", color: C.success }}>{r.status}</span></td>
                <td className="px-5 py-3"><button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: C.primary + "22", color: C.primary }}><Download size={12} />Download</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
