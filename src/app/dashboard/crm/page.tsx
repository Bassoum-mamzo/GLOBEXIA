"use client";
import { useState } from "react";
import { Users, DollarSign, Trophy, Star, CheckSquare, LayoutGrid, List } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const LEADS = [
  { id: 1, name: "Ahmed Al-Rashid", company: "Cairo Trade Group", country: "Egypt", sector: "Manufacturing", value: "$120K", score: 94, stage: "Negotiation", tasks: 2 },
  { id: 2, name: "Fatima Diallo", company: "Sahel Agricultural", country: "Mali", sector: "Agriculture", value: "$85K", score: 89, stage: "Qualified", tasks: 1 },
  { id: 3, name: "Kwame Mensah", company: "Accra Gold Exchange", country: "Ghana", sector: "Finance", value: "$210K", score: 92, stage: "Won", tasks: 0 },
  { id: 4, name: "Ngozi Adeyemi", company: "Lagos Tech Hub", country: "Nigeria", sector: "Technology", value: "$340K", score: 87, stage: "Won", tasks: 3 },
  { id: 5, name: "Mohamed Ben Ali", company: "Casablanca Pharma", country: "Morocco", sector: "Healthcare", value: "$65K", score: 78, stage: "Contacted", tasks: 2 },
  { id: 6, name: "Amara Kouyate", company: "Dakar Marine", country: "Senegal", sector: "Food & Bev.", value: "$48K", score: 72, stage: "New Lead", tasks: 1 },
  { id: 7, name: "Grace Kimani", company: "Nairobi FlowerGate", country: "Kenya", sector: "Agriculture", value: "$92K", score: 85, stage: "Qualified", tasks: 2 },
  { id: 8, name: "Carlos Mendes", company: "Luanda Energy", country: "Angola", sector: "Energy", value: "$580K", score: 91, stage: "Negotiation", tasks: 4 },
];

const STAGES = ["New Lead", "Contacted", "Qualified", "Negotiation", "Won"];

const stageColor = (s: string) => ({ "New Lead": C.muted, "Contacted": C.cyan, "Qualified": C.warning, "Negotiation": C.primary, "Won": C.success }[s] || C.muted);

export default function CRMPage() {
  const [view, setView] = useState<"pipeline" | "list">("pipeline");

  const kpis = [
    { label: "Total Leads", value: LEADS.length.toString(), icon: Users, color: C.primary },
    { label: "Pipeline Value", value: "$1.54M", icon: DollarSign, color: C.success },
    { label: "Deals Won", value: LEADS.filter(l => l.stage === "Won").length.toString(), icon: Trophy, color: C.warning },
    { label: "Avg Score", value: Math.round(LEADS.reduce((a, l) => a + l.score, 0) / LEADS.length).toString(), icon: Star, color: C.cyan },
    { label: "Open Tasks", value: LEADS.reduce((a, l) => a + l.tasks, 0).toString(), icon: CheckSquare, color: "#8B5CF6" },
  ];

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
          <h1 className="text-2xl font-bold">CRM & Pipeline</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView("pipeline")} className="p-2 rounded-lg" style={{ background: view === "pipeline" ? C.primary : C.card, border: `1px solid ${view === "pipeline" ? C.primary : C.border}`, color: view === "pipeline" ? "#fff" : C.muted }}><LayoutGrid size={16} /></button>
          <button onClick={() => setView("list")} className="p-2 rounded-lg" style={{ background: view === "list" ? C.primary : C.card, border: `1px solid ${view === "list" ? C.primary : C.border}`, color: view === "list" ? "#fff" : C.muted }}><List size={16} /></button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-4 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-2">
              <span style={{ color: C.muted, fontSize: 12 }}>{label}</span>
              <Icon size={16} style={{ color }} />
            </div>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Pipeline View */}
      {view === "pipeline" && (
        <div className="flex gap-4 overflow-x-auto pb-2">
          {STAGES.map(stage => {
            const stageLeads = LEADS.filter(l => l.stage === stage);
            const col = stageColor(stage);
            return (
              <div key={stage} className="min-w-56 flex-shrink-0">
                <div className="flex items-center justify-between px-3 py-2 rounded-t-xl" style={{ background: col + "22", border: `1px solid ${col}44` }}>
                  <span className="text-sm font-semibold" style={{ color: col }}>{stage}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: col + "33", color: col }}>{stageLeads.length}</span>
                </div>
                <div className="flex flex-col gap-2 p-2 min-h-32 rounded-b-xl" style={{ background: C.card, border: `1px solid ${col}22`, borderTop: "none" }}>
                  {stageLeads.map(lead => (
                    <div key={lead.id} className="p-3 rounded-lg" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
                      <div className="font-semibold text-sm mb-1">{lead.name}</div>
                      <div className="text-xs mb-2" style={{ color: C.muted }}>{lead.company}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold" style={{ color: C.success }}>{lead.value}</span>
                        <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: col + "22", color: col }}>Score: {lead.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {view === "list" && (
        <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
                {["Contact", "Company", "Country", "Sector", "Value", "Score", "Stage", "Tasks"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {LEADS.map(l => (
                <tr key={l.id} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                  <td className="px-5 py-3 font-medium">{l.name}</td>
                  <td className="px-5 py-3" style={{ color: C.muted }}>{l.company}</td>
                  <td className="px-5 py-3" style={{ color: C.muted }}>{l.country}</td>
                  <td className="px-5 py-3" style={{ color: C.muted }}>{l.sector}</td>
                  <td className="px-5 py-3 font-bold" style={{ color: C.success }}>{l.value}</td>
                  <td className="px-5 py-3"><span style={{ color: l.score >= 90 ? C.success : l.score >= 80 ? C.primary : C.warning, fontWeight: 700 }}>{l.score}</span></td>
                  <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: stageColor(l.stage) + "22", color: stageColor(l.stage) }}>{l.stage}</span></td>
                  <td className="px-5 py-3" style={{ color: l.tasks > 0 ? C.warning : C.muted }}>{l.tasks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
