"use client";
import { useState } from "react";
import { MapPin, Globe, TrendingUp, X } from "lucide-react";
import { africanCountries, internationalMarkets } from "@/data/demo";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const REGIONS = ["All", "West Africa", "North Africa", "East Africa", "Southern Africa", "Central Africa"];

type Country = typeof africanCountries[0];

export default function IntelligenceMapPage() {
  const [region, setRegion] = useState("All");
  const [selected, setSelected] = useState<Country | null>(null);

  const filtered = region === "All" ? africanCountries : africanCountries.filter(c => c.region === region);

  const regionColor = (r: string) => {
    const map: Record<string, string> = { "West Africa": C.success, "North Africa": C.warning, "East Africa": C.cyan, "Southern Africa": C.primary, "Central Africa": "#8B5CF6" };
    return map[r] || C.muted;
  };

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Intelligence Map</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>African market intelligence & global opportunities</span>
      </div>

      {/* Region Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {REGIONS.map(r => (
          <button key={r} onClick={() => setRegion(r)} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: region === r ? C.primary : C.card, color: region === r ? "#fff" : C.muted, border: `1px solid ${region === r ? C.primary : C.border}` }}>
            {r}
          </button>
        ))}
      </div>

      <div className="flex gap-6">
        {/* Country Grid */}
        <div className="flex-1">
          <h3 className="text-sm font-semibold mb-3" style={{ color: C.muted }}>AFRICAN COUNTRIES ({filtered.length})</h3>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {filtered.map(c => (
              <button key={c.code} onClick={() => setSelected(c)} className="p-4 rounded-xl text-left transition-all hover:scale-105" style={{ background: selected?.code === c.code ? C.primary + "22" : C.card, border: `1px solid ${selected?.code === c.code ? C.primary : C.border}` }}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{c.flag}</span>
                  <div>
                    <div className="font-semibold text-sm">{c.name}</div>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: regionColor(c.region) + "22", color: regionColor(c.region) }}>{c.region}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: C.muted }}>GDP: {c.gdp}</span>
                  <div className="flex items-center gap-1 text-xs" style={{ color: C.success }}><TrendingUp size={10} />{c.opportunities.toLocaleString()} opp.</div>
                </div>
              </button>
            ))}
          </div>

          {/* International Markets */}
          <h3 className="text-sm font-semibold mb-3" style={{ color: C.muted }}>INTERNATIONAL MARKETS</h3>
          <div className="grid grid-cols-5 gap-3">
            {internationalMarkets.map(m => (
              <div key={m.name} className="p-3 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="text-2xl mb-1">{m.flag}</div>
                <div className="font-semibold text-sm">{m.name}</div>
                <div className="text-xs mt-1" style={{ color: C.muted }}>{m.region}</div>
                <div className="text-xs mt-1" style={{ color: C.muted }}>{m.gdp}</div>
                <div className="text-xs mt-1 font-semibold" style={{ color: C.success }}>{m.opportunities.toLocaleString()} opp.</div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="w-80 rounded-xl p-5 self-start sticky top-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{selected.flag}</span>
                <div>
                  <div className="font-bold text-lg">{selected.name}</div>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: regionColor(selected.region) + "22", color: regionColor(selected.region) }}>{selected.region}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)}><X size={18} style={{ color: C.muted }} /></button>
            </div>

            <div className="flex gap-3 mb-4">
              <div className="flex-1 p-3 rounded-lg text-center" style={{ background: C.bg }}>
                <div className="text-lg font-bold" style={{ color: C.success }}>{selected.opportunities.toLocaleString()}</div>
                <div className="text-xs" style={{ color: C.muted }}>Opportunities</div>
              </div>
              <div className="flex-1 p-3 rounded-lg text-center" style={{ background: C.bg }}>
                <div className="text-lg font-bold" style={{ color: C.primary }}>{selected.gdp}</div>
                <div className="text-xs" style={{ color: C.muted }}>GDP</div>
              </div>
            </div>

            <div className="mb-3">
              <div className="text-xs font-semibold mb-2" style={{ color: C.muted }}>EXPORTS</div>
              <div className="flex flex-wrap gap-1">{selected.exports.map(e => <span key={e} className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.success + "22", color: C.success }}>{e}</span>)}</div>
            </div>
            <div className="mb-3">
              <div className="text-xs font-semibold mb-2" style={{ color: C.muted }}>IMPORTS</div>
              <div className="flex flex-wrap gap-1">{selected.imports.map(e => <span key={e} className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.warning + "22", color: C.warning }}>{e}</span>)}</div>
            </div>
            <div className="mb-3">
              <div className="text-xs font-semibold mb-2" style={{ color: C.muted }}>KEY SECTORS</div>
              <div className="flex flex-wrap gap-1">{selected.sectors.map(s => <span key={s} className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{s}</span>)}</div>
            </div>
            <div>
              <div className="text-xs font-semibold mb-2" style={{ color: C.muted }}>TOP PARTNERS</div>
              <div className="flex flex-wrap gap-1">{selected.partners.map(p => <span key={p} className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.border, color: C.muted }}>{p}</span>)}</div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: C.muted }}>
              <MapPin size={12} />Capital: {selected.capital} &nbsp;|&nbsp; <Globe size={12} /> {selected.currency}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
