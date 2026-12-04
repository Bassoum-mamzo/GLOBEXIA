"use client";
import { useState } from "react";
import { Database, Table, Download, Filter, Search } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const DATASETS = [
  { name: "African Companies Database", records: "2.4M", updated: "Live", category: "Companies", size: "4.8 GB" },
  { name: "Global Trade Flows", records: "18.2M", updated: "Daily", category: "Trade", size: "12.4 GB" },
  { name: "Buyer Intelligence", records: "847K", updated: "Live", category: "Buyers", size: "2.1 GB" },
  { name: "Supplier Registry", records: "312K", updated: "Weekly", category: "Suppliers", size: "890 MB" },
  { name: "Market Pricing Index", records: "5.6M", updated: "Hourly", category: "Prices", size: "3.2 GB" },
  { name: "Country Risk Scores", records: "194", updated: "Daily", category: "Risk", size: "12 MB" },
  { name: "AfCFTA Trade Data", records: "420K", updated: "Monthly", category: "Trade", size: "680 MB" },
  { name: "E-commerce Products", records: "84K", updated: "Live", category: "E-commerce", size: "240 MB" },
];

const CATEGORIES = ["All", "Companies", "Trade", "Buyers", "Suppliers", "Prices", "Risk", "E-commerce"];

export default function DataExplorerPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = DATASETS.filter(d =>
    (category === "All" || d.category === category) &&
    (!query || d.name.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Data Explorer</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Browse, filter and export GLOBEXIA datasets</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total Datasets", value: DATASETS.length.toString(), icon: Database, color: C.primary },
          { label: "Total Records", value: "27M+", icon: Table, color: C.success },
          { label: "Export Formats", value: "CSV, JSON, XLSX", icon: Download, color: C.warning },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-2"><span style={{ color: C.muted, fontSize: 13 }}>{label}</span><Icon size={16} style={{ color }} /></div>
            <div className="text-xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-5">
        <div className="flex items-center gap-2 px-4 flex-1" style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, height: 44 }}>
          <Search size={15} style={{ color: C.muted }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search datasets..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: C.text }} />
        </div>
        <div className="flex items-center gap-2 px-3">
          <Filter size={14} style={{ color: C.muted }} />
          <div className="flex gap-2">
            {CATEGORIES.map(c => <button key={c} onClick={() => setCategory(c)} className="px-3 py-1.5 rounded-lg text-xs" style={{ background: category === c ? C.primary : C.card, color: category === c ? "#fff" : C.muted, border: `1px solid ${category === c ? C.primary : C.border}` }}>{c}</button>)}
          </div>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Dataset Name", "Records", "Category", "Updated", "Size", "Action"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((d, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3"><div className="flex items-center gap-2"><Database size={14} style={{ color: C.primary }} /><span className="font-medium">{d.name}</span></div></td>
                <td className="px-5 py-3 font-semibold" style={{ color: C.cyan }}>{d.records}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{d.category}</span></td>
                <td className="px-5 py-3"><span className="text-xs" style={{ color: d.updated === "Live" ? C.success : C.muted }}>{d.updated}</span></td>
                <td className="px-5 py-3 text-xs" style={{ color: C.muted }}>{d.size}</td>
                <td className="px-5 py-3"><button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: C.success + "22", color: C.success }}><Download size={11} />Export</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
