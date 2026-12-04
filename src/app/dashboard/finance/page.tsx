"use client";
import { useState } from "react";
import { DollarSign, TrendingUp, PieChart, Lightbulb, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const financialData = [
  { month: "Jan", revenue: 42, cost: 28, profit: 14 },
  { month: "Feb", revenue: 48, cost: 30, profit: 18 },
  { month: "Mar", revenue: 55, cost: 32, profit: 23 },
  { month: "Apr", revenue: 61, cost: 34, profit: 27 },
  { month: "May", revenue: 70, cost: 38, profit: 32 },
  { month: "Jun", revenue: 78, cost: 40, profit: 38 },
  { month: "Jul", revenue: 85, cost: 42, profit: 43 },
  { month: "Aug", revenue: 92, cost: 45, profit: 47 },
  { month: "Sep", revenue: 88, cost: 43, profit: 45 },
  { month: "Oct", revenue: 98, cost: 48, profit: 50 },
  { month: "Nov", revenue: 108, cost: 52, profit: 56 },
  { month: "Dec", revenue: 120, cost: 56, profit: 64 },
];

const INVESTMENTS = [
  { name: "West Africa Agri-Tech Fund", sector: "Agriculture", roi: "+42%", risk: "Medium", amount: "$2.4M", status: "Open" },
  { name: "East Africa Digital Infrastructure", sector: "Technology", roi: "+38%", risk: "Low", amount: "$5.8M", status: "Open" },
  { name: "North Africa Energy Transition", sector: "Energy", roi: "+55%", risk: "High", amount: "$12M", status: "Limited" },
  { name: "Pan-Africa Logistics Network", sector: "Logistics", roi: "+29%", risk: "Low", amount: "$3.2M", status: "Open" },
  { name: "Africa FinTech Growth Fund", sector: "Finance", roi: "+61%", risk: "Medium", amount: "$8.4M", status: "Open" },
];

export default function FinancePage() {
  const [investment, setInvestment] = useState(100000);
  const [roi, setRoi] = useState(35);
  const [years, setYears] = useState(3);

  const projected = Math.round(investment * Math.pow(1 + roi / 100, years));
  const profit = projected - investment;

  const riskColor = (r: string) => r === "Low" ? C.success : r === "Medium" ? C.warning : C.danger;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Financial Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>ROI analysis, projections & investment opportunities</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Revenue (YTD)", value: "$845K", icon: DollarSign, color: C.success, change: "+18%" },
          { label: "Net Profit Margin", value: "52.3%", icon: TrendingUp, color: C.primary, change: "+4.2%" },
          { label: "Active Investments", value: "12", icon: PieChart, color: C.warning, change: "+3" },
          { label: "Opportunities", value: "$42.8M", icon: Lightbulb, color: C.cyan, change: "+5" },
        ].map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3"><span style={{ color: C.muted, fontSize: 13 }}>{label}</span><Icon size={18} style={{ color }} /></div>
            <div className="text-2xl font-bold mb-1">{value}</div>
            <div className="flex items-center gap-1 text-xs" style={{ color: C.success }}><ArrowUpRight size={11} />{change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Area Chart */}
        <div className="col-span-2 p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Revenue / Cost / Profit Trend ($K)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={financialData}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.primary} stopOpacity={0.3} /><stop offset="95%" stopColor={C.primary} stopOpacity={0} /></linearGradient>
                <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.success} stopOpacity={0.3} /><stop offset="95%" stopColor={C.success} stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
              <Legend wrapperStyle={{ color: C.muted }} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke={C.primary} fill="url(#gRev)" strokeWidth={2} />
              <Area type="monotone" dataKey="cost" name="Cost" stroke={C.danger} fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="profit" name="Profit" stroke={C.success} fill="url(#gProfit)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ROI Simulator */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">ROI Simulator</h3>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs mb-1 block" style={{ color: C.muted }}>Initial Investment ($)</label>
              <input type="number" value={investment} onChange={e => setInvestment(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text }} />
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: C.muted }}>Expected Annual ROI (%)</label>
              <input type="number" value={roi} onChange={e => setRoi(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text }} />
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: C.muted }}>Time Horizon (years)</label>
              <input type="number" value={years} onChange={e => setYears(Number(e.target.value))} min={1} max={20} className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text }} />
            </div>
            <div className="p-3 rounded-xl mt-2" style={{ background: C.bg }}>
              <div className="text-xs mb-2" style={{ color: C.muted }}>Projected Value after {years}y</div>
              <div className="text-2xl font-bold" style={{ color: C.success }}>${projected.toLocaleString()}</div>
              <div className="text-sm mt-1" style={{ color: C.warning }}>+${profit.toLocaleString()} profit</div>
            </div>
          </div>
        </div>
      </div>

      {/* Investments Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}><h3 className="font-semibold">Investment Opportunities</h3></div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Fund Name", "Sector", "Est. ROI", "Risk", "Min. Amount", "Status"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {INVESTMENTS.map((inv, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3 font-medium">{inv.name}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{inv.sector}</span></td>
                <td className="px-5 py-3 font-bold" style={{ color: C.success }}>{inv.roi}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: riskColor(inv.risk) + "22", color: riskColor(inv.risk) }}>{inv.risk}</span></td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{inv.amount}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs" style={{ background: inv.status === "Open" ? C.success + "22" : C.warning + "22", color: inv.status === "Open" ? C.success : C.warning }}>{inv.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
