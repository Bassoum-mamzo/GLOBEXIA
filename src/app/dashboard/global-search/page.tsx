"use client";
import { useState } from "react";
import { Search, Filter, Globe, Building2, Users, Truck, Star } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const ALL_RESULTS = [
  { company: "Sahel Agricultural Corp", country: "Mali", sector: "Agriculture", type: "Exporter", score: 94 },
  { company: "Lagos Tech Hub", country: "Nigeria", sector: "Technology", type: "Buyer", score: 89 },
  { company: "Cairo Trade Group", country: "Egypt", sector: "Manufacturing", type: "Supplier", score: 87 },
  { company: "Dakar Marine Foods", country: "Senegal", sector: "Food & Beverage", type: "Exporter", score: 83 },
  { company: "Johannesburg Minerals", country: "South Africa", sector: "Mining", type: "Buyer", score: 81 },
  { company: "East Africa Logistics", country: "Kenya", sector: "Logistics", type: "Supplier", score: 78 },
  { company: "Rabat Phosphates Ltd", country: "Morocco", sector: "Mining", type: "Exporter", score: 76 },
  { company: "Accra Gold Exchange", country: "Ghana", sector: "Finance", type: "Buyer", score: 74 },
  { company: "Nairobi FlowerGate", country: "Kenya", sector: "Agriculture", type: "Exporter", score: 71 },
  { company: "Luanda Energy Corp", country: "Angola", sector: "Oil & Gas", type: "Supplier", score: 68 },
];

const CATEGORIES = [
  { label: "Companies", icon: Building2 },
  { label: "Buyers", icon: Users },
  { label: "Suppliers", icon: Truck },
  { label: "Markets", icon: Globe },
];

const CONTINENTS = ["All", "Africa", "Europe", "Asia", "Americas", "Middle East"];
const SECTORS = ["All", "Agriculture", "Technology", "Mining", "Manufacturing", "Logistics", "Finance", "Oil & Gas", "Food & Beverage"];

export default function GlobalSearchPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Companies");
  const [continent, setContinent] = useState("All");
  const [sector, setSector] = useState("All");
  const [results, setResults] = useState<typeof ALL_RESULTS>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    let filtered = ALL_RESULTS;
    if (query) filtered = filtered.filter(r => r.company.toLowerCase().includes(query.toLowerCase()) || r.country.toLowerCase().includes(query.toLowerCase()) || r.sector.toLowerCase().includes(query.toLowerCase()));
    if (sector !== "All") filtered = filtered.filter(r => r.sector === sector);
    setResults(filtered.length > 0 ? filtered : ALL_RESULTS.slice(0, 5));
    setSearched(true);
  };

  const scoreColor = (s: number) => s >= 90 ? C.success : s >= 75 ? C.primary : C.warning;
  const typeColor = (t: string) => t === "Buyer" ? C.cyan : t === "Supplier" ? C.warning : C.success;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Global Search Engine</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Search across 2.4M+ companies, buyers, suppliers & markets</span>
      </div>

      {/* Search Bar */}
      <div className="flex gap-3 mb-5">
        <div className="flex-1 flex items-center gap-2 px-4" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, height: 48 }}>
          <Search size={18} style={{ color: C.muted }} />
          <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()} placeholder="Search companies, buyers, suppliers, markets..." className="flex-1 bg-transparent outline-none" style={{ color: C.text, fontSize: 15 }} />
        </div>
        <button onClick={handleSearch} className="px-6 font-semibold rounded-xl" style={{ background: C.primary, color: "#fff", height: 48 }}>Search</button>
      </div>

      {/* Category Buttons */}
      <div className="flex gap-3 mb-5">
        {CATEGORIES.map(({ label, icon: Icon }) => (
          <button key={label} onClick={() => setCategory(label)} className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm" style={{ background: category === label ? C.primary : C.card, color: category === label ? "#fff" : C.muted, border: `1px solid ${category === label ? C.primary : C.border}` }}>
            <Icon size={15} />{label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6 p-4 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <Filter size={16} style={{ color: C.muted, marginTop: 2 }} />
        <div className="flex flex-wrap gap-2">
          <span style={{ color: C.muted, fontSize: 13, marginRight: 4 }}>Continent:</span>
          {CONTINENTS.map(c => <button key={c} onClick={() => setContinent(c)} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: continent === c ? C.cyan + "22" : "transparent", color: continent === c ? C.cyan : C.muted, border: `1px solid ${continent === c ? C.cyan : C.border}` }}>{c}</button>)}
        </div>
        <div className="flex flex-wrap gap-2 ml-4">
          <span style={{ color: C.muted, fontSize: 13, marginRight: 4 }}>Sector:</span>
          {SECTORS.map(s => <button key={s} onClick={() => setSector(s)} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: sector === s ? C.warning + "22" : "transparent", color: sector === s ? C.warning : C.muted, border: `1px solid ${sector === s ? C.warning : C.border}` }}>{s}</button>)}
        </div>
      </div>

      {/* Results Table */}
      {searched && (
        <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: `1px solid ${C.border}` }}>
            <span className="font-semibold">{results.length} Results Found</span>
            <span style={{ color: C.muted, fontSize: 13 }}>Showing top {results.length} of {results.length} matches</span>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
                {["Company", "Country", "Sector", "Type", "Score"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, cursor: "pointer" }} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3 font-medium">{r.company}</td>
                  <td className="px-5 py-3" style={{ color: C.muted }}>{r.country}</td>
                  <td className="px-5 py-3" style={{ color: C.muted }}>{r.sector}</td>
                  <td className="px-5 py-3"><span className="px-2 py-1 rounded-full text-xs font-semibold" style={{ background: typeColor(r.type) + "22", color: typeColor(r.type) }}>{r.type}</span></td>
                  <td className="px-5 py-3"><div className="flex items-center gap-2"><Star size={13} style={{ color: scoreColor(r.score) }} /><span style={{ color: scoreColor(r.score), fontWeight: 700 }}>{r.score}</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!searched && (
        <div className="text-center py-16" style={{ color: C.muted }}>
          <Search size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg">Enter a search term to find companies, buyers, suppliers, or markets</p>
          <p className="text-sm mt-2">Try: "cocoa exporters Ghana" or "tech buyers Nigeria"</p>
        </div>
      )}
    </div>
  );
}
