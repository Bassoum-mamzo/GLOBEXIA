"use client";
import { Link, TrendingUp, AlertTriangle, Construction } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

export default function SupplyChainPage() {
  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Supply Chain Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>End-to-end supply chain visibility, risks & optimization</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Chains Monitored", value: "8,420", icon: Link, color: C.primary },
          { label: "Disruptions Detected", value: "124", icon: AlertTriangle, color: C.danger },
          { label: "Efficiency Score", value: "84%", icon: TrendingUp, color: C.success },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-6 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3">
              <span style={{ color: C.muted, fontSize: 14 }}>{label}</span>
              <div className="p-2 rounded-lg" style={{ background: color + "22" }}><Icon size={20} style={{ color }} /></div>
            </div>
            <div className="text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-12 text-center" style={{ background: C.card, border: `2px dashed ${C.border}` }}>
        <Construction size={48} className="mx-auto mb-4" style={{ color: C.success }} />
        <h2 className="text-xl font-bold mb-2">Supply Chain Intelligence Engine</h2>
        <p className="mb-2" style={{ color: C.muted }}>Real-time supply chain mapping, disruption alerts, supplier risk scoring & route optimization across Africa.</p>
        <p className="text-sm mb-6" style={{ color: C.muted }}>Integrates with shipping APIs, port data & customs clearance systems.</p>
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold" style={{ background: C.success + "22", color: C.success, border: `1px solid ${C.success}44` }}>
          <Link size={18} />Full feature coming in next release
        </div>
      </div>
    </div>
  );
}
