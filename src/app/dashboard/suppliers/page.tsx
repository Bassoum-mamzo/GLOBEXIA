"use client";
import { useState } from "react";
import { Search, Truck, GitCompare } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const SUPPLIERS = [
  { company: "Ethiopian Coffee Union", country: "Ethiopia", product: "Arabica Coffee", moq: "500 kg", certs: ["Organic", "Fairtrade"], score: 96 },
  { company: "Ghana Cocoa Board", country: "Ghana", product: "Cocoa Beans", moq: "1 MT", certs: ["UTZ", "Rainforest Alliance"], score: 94 },
  { company: "Kenya Tea Dev. Agency", country: "Kenya", product: "Black Tea", moq: "200 kg", certs: ["ISO 22000", "Fairtrade"], score: 92 },
  { company: "Morocco Phosphate Corp", country: "Morocco", product: "Phosphate Rock", moq: "50 MT", certs: ["ISO 9001", "ISO 14001"], score: 90 },
  { company: "Senegal Fish Export", country: "Senegal", product: "Dried Fish", moq: "2 MT", certs: ["HACCP", "MSC"], score: 87 },
  { company: "South Africa Platinum", country: "South Africa", product: "Platinum Group", moq: "10 kg", certs: ["ISO 9001", "LBMA"], score: 85 },
  { company: "Nigeria Palm Oil Ltd", country: "Nigeria", product: "Crude Palm Oil", moq: "20 MT", certs: ["RSPO", "ISO 22000"], score: 83 },
  { company: "Tanzania Cashew Proc.", country: "Tanzania", product: "Cashew Nuts", moq: "500 kg", certs: ["Organic", "HACCP"], score: 81 },
  { company: "Ivory Coast Timber Co.", country: "Côte d'Ivoire", product: "FSC Timber", moq: "10 M³", certs: ["FSC", "PEFC"], score: 78 },
  { company: "Egypt Cotton Mills", country: "Egypt", product: "Long Staple Cotton", moq: "5 MT", certs: ["GOTS", "ISO 9001"], score: 76 },
];

const PRODUCTS = ["All", "Coffee", "Cocoa", "Tea", "Phosphate", "Fish", "Platinum", "Palm Oil", "Cashew", "Timber", "Cotton"];

export default function SuppliersPage() {
  const [query, setQuery] = useState("");
  const [compared, setCompared] = useState<string[]>([]);

  const filtered = SUPPLIERS.filter(s => {
    const q = query.toLowerCase();
    return !q || s.company.toLowerCase().includes(q) || s.country.toLowerCase().includes(q) || s.product.toLowerCase().includes(q);
  });

  const toggleCompare = (company: string) => {
    setCompared(prev => prev.includes(company) ? prev.filter(c => c !== company) : prev.length < 3 ? [...prev, company] : prev);
  };

  const scoreColor = (s: number) => s >= 90 ? C.success : s >= 80 ? C.primary : C.warning;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Supplier Finder</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Verified suppliers with quality certifications</span>
      </div>

      <div className="flex gap-4 mb-5">
        <div className="flex-1 flex items-center gap-2 px-4" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, height: 44 }}>
          <Search size={16} style={{ color: C.muted }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by product, country or company..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: C.text }} />
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <Truck size={16} style={{ color: C.warning }} />
          <span className="text-sm font-semibold">{filtered.length} suppliers</span>
        </div>
        {compared.length > 1 && (
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm" style={{ background: C.primary, color: "#fff" }}>
            <GitCompare size={15} />Compare ({compared.length})
          </button>
        )}
      </div>

      {compared.length > 0 && (
        <div className="p-3 rounded-xl mb-5 flex items-center gap-3" style={{ background: C.primary + "11", border: `1px solid ${C.primary}44` }}>
          <GitCompare size={15} style={{ color: C.primary }} />
          <span className="text-sm" style={{ color: C.primary }}>Comparing: {compared.join(", ")}</span>
          <button onClick={() => setCompared([])} className="text-xs ml-auto" style={{ color: C.muted }}>Clear</button>
        </div>
      )}

      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Company", "Country", "Product", "MOQ", "Certifications", "Score", "Compare"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, background: compared.includes(s.company) ? C.primary + "11" : "transparent" }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{s.company}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{s.country}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{s.product}</td>
                <td className="px-5 py-3"><span className="text-xs px-2 py-1 rounded" style={{ background: C.border, color: C.muted }}>{s.moq}</span></td>
                <td className="px-5 py-3"><div className="flex flex-wrap gap-1">{s.certs.map(c => <span key={c} className="px-1.5 py-0.5 rounded text-xs" style={{ background: C.success + "22", color: C.success }}>{c}</span>)}</div></td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full" style={{ background: C.border }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${s.score}%`, background: scoreColor(s.score) }} />
                    </div>
                    <span className="font-bold text-xs" style={{ color: scoreColor(s.score) }}>{s.score}</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <button onClick={() => toggleCompare(s.company)} className="px-2 py-1 rounded text-xs font-medium" style={{ background: compared.includes(s.company) ? C.primary : C.border, color: compared.includes(s.company) ? "#fff" : C.muted }}>
                    {compared.includes(s.company) ? "Selected" : "Compare"}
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
