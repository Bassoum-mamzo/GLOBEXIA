"use client";
import { useState } from "react";
import { Target, Eye, TrendingUp, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const COMPETITORS = [
  { company: "Olam International", markets: "52 countries", traffic: "2.4M/mo", ads: "Active", seoScore: 78, threat: "High" },
  { company: "Louis Dreyfus", markets: "45 countries", traffic: "1.8M/mo", ads: "Active", seoScore: 82, threat: "High" },
  { company: "Cargill Africa", markets: "38 countries", traffic: "1.2M/mo", ads: "Moderate", seoScore: 71, threat: "High" },
  { company: "Viterra", markets: "29 countries", traffic: "890K/mo", ads: "Active", seoScore: 68, threat: "Medium" },
  { company: "COFCO International", markets: "34 countries", traffic: "1.1M/mo", ads: "Active", seoScore: 74, threat: "High" },
  { company: "Noble Group", markets: "22 countries", traffic: "540K/mo", ads: "Low", seoScore: 59, threat: "Medium" },
  { company: "Africa Trade Hub", markets: "18 countries", traffic: "320K/mo", ads: "Moderate", seoScore: 55, threat: "Low" },
  { company: "Pan-African Trade Co.", markets: "15 countries", traffic: "240K/mo", ads: "Low", seoScore: 48, threat: "Low" },
];

const trafficData = COMPETITORS.slice(0, 6).map(c => ({
  name: c.company.split(" ")[0],
  traffic: parseFloat(c.traffic.replace(/[^0-9.]/g, "")) * (c.traffic.includes("M") ? 1000 : 1),
}));

export default function CompetitorsPage() {
  const [tracked, setTracked] = useState<string[]>(["Olam International"]);

  const threatColor = (t: string) => t === "High" ? C.danger : t === "Medium" ? C.warning : C.success;
  const adsColor = (a: string) => a === "Active" ? C.danger : a === "Moderate" ? C.warning : C.muted;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Competitor Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Monitor and analyze your top global competitors</span>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Tracked Competitors", value: tracked.length.toString(), icon: Eye, color: C.primary },
          { label: "High Threat", value: COMPETITORS.filter(c => c.threat === "High").toString().split(",").length.toString(), icon: AlertTriangle, color: C.danger },
          { label: "Active Ad Spenders", value: COMPETITORS.filter(c => c.ads === "Active").length.toString(), icon: TrendingUp, color: C.warning },
          { label: "Markets Monitored", value: "52", icon: Target, color: C.success },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-4 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-2"><span style={{ color: C.muted, fontSize: 12 }}>{label}</span><Icon size={16} style={{ color }} /></div>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Traffic Chart */}
      <div className="p-5 rounded-xl mb-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <h3 className="font-semibold mb-4">Traffic Comparison (K visits/month)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={trafficData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis type="number" tick={{ fill: C.muted, fontSize: 11 }} />
            <YAxis dataKey="name" type="category" tick={{ fill: C.muted, fontSize: 11 }} width={80} />
            <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
            <Bar dataKey="traffic" fill={C.primary} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Competitors Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Company", "Markets", "Est. Traffic", "Ads", "SEO Score", "Threat Level", "Track"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((c, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, background: tracked.includes(c.company) ? C.primary + "08" : "transparent" }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{c.company}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{c.markets}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{c.traffic}</td>
                <td className="px-5 py-3"><span className="text-xs font-medium" style={{ color: adsColor(c.ads) }}>{c.ads}</span></td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full" style={{ background: C.border }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${c.seoScore}%`, background: C.cyan }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: C.cyan }}>{c.seoScore}</span>
                  </div>
                </td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: threatColor(c.threat) + "22", color: threatColor(c.threat) }}>{c.threat}</span></td>
                <td className="px-5 py-3">
                  <button onClick={() => setTracked(prev => prev.includes(c.company) ? prev.filter(x => x !== c.company) : [...prev, c.company])} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: tracked.includes(c.company) ? C.success + "22" : C.card, color: tracked.includes(c.company) ? C.success : C.muted, border: `1px solid ${tracked.includes(c.company) ? C.success : C.border}` }}>
                    {tracked.includes(c.company) ? "Tracking" : "Track"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
