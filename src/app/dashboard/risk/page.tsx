"use client";
import { AlertTriangle, Shield, TrendingDown, Activity, ArrowUpRight } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const RISKS = [
  { country: "🇳🇬 Nigeria", political: 68, economic: 72, currency: 61, overall: "Medium", trend: "stable" },
  { country: "🇪🇹 Ethiopia", political: 55, economic: 63, currency: 70, overall: "High", trend: "worsening" },
  { country: "🇿🇦 South Africa", political: 75, economic: 71, currency: 68, overall: "Medium", trend: "improving" },
  { country: "🇲🇦 Morocco", political: 82, economic: 79, currency: 83, overall: "Low", trend: "stable" },
  { country: "🇰🇪 Kenya", political: 78, economic: 74, currency: 72, overall: "Low", trend: "improving" },
  { country: "🇨🇩 DR Congo", political: 38, economic: 42, currency: 35, overall: "High", trend: "worsening" },
];

export default function RiskPage() {
  const riskColor = (r: string) => r === "Low" ? C.success : r === "Medium" ? C.warning : C.danger;
  const trendColor = (t: string) => t === "improving" ? C.success : t === "worsening" ? C.danger : C.muted;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Risk Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Political, economic & currency risk assessment across Africa</span>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "High Risk Markets", value: "12", icon: AlertTriangle, color: C.danger },
          { label: "Medium Risk", value: "24", icon: TrendingDown, color: C.warning },
          { label: "Low Risk", value: "18", icon: Shield, color: C.success },
          { label: "Monitored Countries", value: "54", icon: Activity, color: C.primary },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-2"><span style={{ color: C.muted, fontSize: 12 }}>{label}</span><Icon size={16} style={{ color }} /></div>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl overflow-hidden mb-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}><h3 className="font-semibold">Country Risk Profiles</h3></div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Country", "Political Score", "Economic Score", "Currency Score", "Overall Risk", "Trend"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {RISKS.map((r, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{r.country}</td>
                {[r.political, r.economic, r.currency].map((score, j) => (
                  <td key={j} className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full" style={{ background: C.border }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${score}%`, background: score >= 75 ? C.success : score >= 55 ? C.warning : C.danger }} />
                      </div>
                      <span className="text-xs font-bold" style={{ color: score >= 75 ? C.success : score >= 55 ? C.warning : C.danger }}>{score}</span>
                    </div>
                  </td>
                ))}
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: riskColor(r.overall) + "22", color: riskColor(r.overall) }}>{r.overall}</span></td>
                <td className="px-5 py-3"><span className="text-xs font-medium capitalize" style={{ color: trendColor(r.trend) }}>{r.trend}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 rounded-xl text-center" style={{ background: C.card, border: `1px solid ${C.danger}44` }}>
        <AlertTriangle size={32} className="mx-auto mb-3" style={{ color: C.danger }} />
        <h3 className="font-bold mb-2">Advanced Risk Analytics — Coming Soon</h3>
        <p style={{ color: C.muted, fontSize: 14 }}>Real-time political events monitoring, predictive risk modeling & automated mitigation recommendations.</p>
        <div className="flex items-center justify-center gap-1 mt-3 text-sm" style={{ color: C.warning }}><ArrowUpRight size={14} />Full risk dashboard launching Q1 2027</div>
      </div>
    </div>
  );
}
