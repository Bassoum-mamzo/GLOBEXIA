"use client";
import { ArrowLeftRight, TrendingUp, Globe, Construction } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

export default function TradeFinderPage() {
  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Importer & Exporter Finder</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Discover verified importers and exporters globally</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Active Importers", value: "340K+", icon: ArrowLeftRight, color: C.warning },
          { label: "Active Exporters", value: "280K+", icon: TrendingUp, color: C.success },
          { label: "Countries", value: "194", icon: Globe, color: C.cyan },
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
        <Construction size={48} className="mx-auto mb-4" style={{ color: C.warning }} />
        <h2 className="text-xl font-bold mb-2">Trade Finder Engine</h2>
        <p className="mb-2" style={{ color: C.muted }}>Advanced search for verified importers & exporters with HS codes, trade volumes, contact data & match scoring.</p>
        <p className="text-sm mb-6" style={{ color: C.muted }}>Powered by customs data, shipping records & AI verification.</p>
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold" style={{ background: C.warning + "22", color: C.warning, border: `1px solid ${C.warning}44` }}>
          <ArrowLeftRight size={18} />Full feature coming in next release
        </div>
      </div>
    </div>
  );
}
