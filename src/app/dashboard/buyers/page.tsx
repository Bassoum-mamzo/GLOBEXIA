"use client";
import { useState } from "react";
import { Search, Users, Filter } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const ALL_BUYERS = [
  { company: "Cairo Trade Group", country: "Egypt", sector: "Manufacturing", type: "Importer", score: 94, confidence: "High" },
  { company: "Lagos Import Co.", country: "Nigeria", sector: "Electronics", type: "Distributor", score: 91, confidence: "High" },
  { company: "Casablanca Textiles", country: "Morocco", sector: "Fashion", type: "Wholesale", score: 88, confidence: "High" },
  { company: "Nairobi Supermart", country: "Kenya", sector: "FMCG", type: "Retailer", score: 85, confidence: "Medium" },
  { company: "Accra Metro Foods", country: "Ghana", sector: "Food & Bev.", type: "Importer", score: 83, confidence: "High" },
  { company: "Dakar Electronics", country: "Senegal", sector: "Electronics", type: "Distributor", score: 80, confidence: "Medium" },
  { company: "Abidjan Pharma Group", country: "Côte d'Ivoire", sector: "Healthcare", type: "Importer", score: 78, confidence: "High" },
  { company: "Kampala Fresh Markets", country: "Uganda", sector: "Agriculture", type: "Wholesale", score: 75, confidence: "Medium" },
  { company: "Addis Consumer Goods", country: "Ethiopia", sector: "FMCG", type: "Retailer", score: 72, confidence: "Low" },
  { company: "Luanda Industrial", country: "Angola", sector: "Manufacturing", type: "Importer", score: 70, confidence: "Medium" },
];

const SECTORS = ["All", "Manufacturing", "Electronics", "Fashion", "FMCG", "Food & Bev.", "Healthcare", "Agriculture"];
const COUNTRIES = ["All", "Egypt", "Nigeria", "Morocco", "Kenya", "Ghana", "Senegal", "Côte d'Ivoire", "Uganda", "Ethiopia", "Angola"];
const TYPES = ["All", "Importer", "Distributor", "Wholesale", "Retailer"];

export default function BuyersPage() {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("All");
  const [country, setCountry] = useState("All");
  const [type, setType] = useState("All");

  const filtered = ALL_BUYERS.filter(b => {
    const q = query.toLowerCase();
    return (!q || b.company.toLowerCase().includes(q) || b.country.toLowerCase().includes(q)) &&
      (sector === "All" || b.sector === sector) &&
      (country === "All" || b.country === country) &&
      (type === "All" || b.type === type);
  });

  const confColor = (c: string) => c === "High" ? C.success : c === "Medium" ? C.warning : C.danger;
  const scoreColor = (s: number) => s >= 90 ? C.success : s >= 80 ? C.primary : C.warning;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Buyer Finder</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Discover qualified buyers for your products globally</span>
      </div>

      {/* Search + Stats */}
      <div className="flex gap-4 mb-5">
        <div className="flex-1 flex items-center gap-2 px-4" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, height: 44 }}>
          <Search size={16} style={{ color: C.muted }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search buyers by company or country..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: C.text }} />
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <Users size={16} style={{ color: C.cyan }} />
          <span className="text-sm font-semibold">{filtered.length} buyers found</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 p-4 rounded-xl mb-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <Filter size={15} style={{ color: C.muted, marginTop: 3 }} />
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs" style={{ color: C.muted }}>Sector:</span>
          {SECTORS.map(s => <button key={s} onClick={() => setSector(s)} className="px-3 py-1 rounded-full text-xs" style={{ background: sector === s ? C.primary + "33" : "transparent", color: sector === s ? C.primary : C.muted, border: `1px solid ${sector === s ? C.primary : C.border}` }}>{s}</button>)}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs" style={{ color: C.muted }}>Type:</span>
          {TYPES.map(t => <button key={t} onClick={() => setType(t)} className="px-3 py-1 rounded-full text-xs" style={{ background: type === t ? C.cyan + "33" : "transparent", color: type === t ? C.cyan : C.muted, border: `1px solid ${type === t ? C.cyan : C.border}` }}>{t}</button>)}
        </div>
      </div>

      {/* Results Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Company", "Country", "Sector", "Type", "Match Score", "Confidence"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((b, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{b.company}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{b.country}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{b.sector}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{b.type}</span></td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full" style={{ background: C.border }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${b.score}%`, background: scoreColor(b.score) }} />
                    </div>
                    <span className="text-xs font-bold w-8 text-right" style={{ color: scoreColor(b.score) }}>{b.score}</span>
                  </div>
                </td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: confColor(b.confidence) + "22", color: confColor(b.confidence) }}>{b.confidence}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
