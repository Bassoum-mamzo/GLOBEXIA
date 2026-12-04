"use client";
import { ShoppingCart, TrendingUp, Store, ArrowUpRight, Package } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const weeklyTrend = [
  { day: "Mon", jumia: 240, konga: 180, amazon: 420, temu: 380 },
  { day: "Tue", jumia: 280, konga: 210, amazon: 460, temu: 390 },
  { day: "Wed", jumia: 320, konga: 240, amazon: 490, temu: 410 },
  { day: "Thu", jumia: 290, konga: 220, amazon: 475, temu: 440 },
  { day: "Fri", jumia: 380, konga: 290, amazon: 540, temu: 490 },
  { day: "Sat", jumia: 450, konga: 350, amazon: 620, temu: 580 },
  { day: "Sun", jumia: 390, konga: 300, amazon: 570, temu: 520 },
];

const PRODUCTS = [
  { product: "Wireless Earbuds Pro", store: "Jumia Nigeria", price: "$28", estSales: "2,340/mo", trendScore: 96 },
  { product: "Portable Solar Charger", store: "Amazon Global", price: "$45", estSales: "1,890/mo", trendScore: 94 },
  { product: "Smart Water Bottle", store: "Temu", price: "$12", estSales: "4,230/mo", trendScore: 92 },
  { product: "LED Desk Lamp USB", store: "Konga", price: "$18", estSales: "1,560/mo", trendScore: 89 },
  { product: "Fitness Resistance Bands", store: "Amazon", price: "$14", estSales: "3,120/mo", trendScore: 87 },
  { product: "Mobile Phone Stand", store: "Jumia Kenya", price: "$8", estSales: "5,840/mo", trendScore: 85 },
  { product: "Reusable Shopping Bags", store: "Shopify Store", price: "$6", estSales: "2,780/mo", trendScore: 83 },
  { product: "Bluetooth Speaker Mini", store: "Jumia", price: "$22", estSales: "1,240/mo", trendScore: 80 },
];

const STORES = [
  { name: "Jumia Nigeria", country: "Nigeria", category: "General", sellers: "12K+", gmv: "$240M/yr", trend: "+28%" },
  { name: "Takealot", country: "South Africa", category: "General", sellers: "8K+", gmv: "$380M/yr", trend: "+19%" },
  { name: "Kilimall", country: "Kenya", category: "Electronics", sellers: "3K+", gmv: "$45M/yr", trend: "+34%" },
  { name: "Souq Egypt", country: "Egypt", category: "General", sellers: "15K+", gmv: "$210M/yr", trend: "+22%" },
];

export default function EcommercePage() {
  const trendColor = (s: number) => s >= 90 ? C.success : s >= 85 ? C.primary : C.warning;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">E-commerce Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Winning products, trending stores & market insights</span>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Products Tracked", value: "84K+", icon: Package, color: C.primary },
          { label: "Active Stores", value: "12,400", icon: Store, color: C.success },
          { label: "Avg. Trend Score", value: "87.4", icon: TrendingUp, color: C.warning },
          { label: "Market Volume", value: "$4.2B", icon: ShoppingCart, color: C.cyan },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-3"><span style={{ color: C.muted, fontSize: 13 }}>{label}</span><Icon size={18} style={{ color }} /></div>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Line Chart */}
      <div className="p-5 rounded-xl mb-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <h3 className="font-semibold mb-4">Weekly Sales Trend by Platform (units)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={weeklyTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="day" tick={{ fill: C.muted, fontSize: 11 }} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} />
            <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
            <Legend wrapperStyle={{ color: C.muted }} />
            <Line type="monotone" dataKey="jumia" name="Jumia" stroke={C.success} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="konga" name="Konga" stroke={C.warning} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="amazon" name="Amazon" stroke={C.primary} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="temu" name="Temu" stroke={C.cyan} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Winning Products */}
        <div className="col-span-2 rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}><h3 className="font-semibold">Winning Products</h3></div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
                {["Product", "Store", "Price", "Est. Sales", "Trend Score"].map(h => <th key={h} className="px-4 py-2 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                  <td className="px-4 py-2.5 font-medium text-xs">{p.product}</td>
                  <td className="px-4 py-2.5 text-xs" style={{ color: C.muted }}>{p.store}</td>
                  <td className="px-4 py-2.5 font-semibold text-xs" style={{ color: C.success }}>{p.price}</td>
                  <td className="px-4 py-2.5 text-xs" style={{ color: C.muted }}>{p.estSales}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-12 h-1.5 rounded-full" style={{ background: C.border }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${p.trendScore}%`, background: trendColor(p.trendScore) }} />
                      </div>
                      <span className="text-xs font-bold" style={{ color: trendColor(p.trendScore) }}>{p.trendScore}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Stores */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Top African Stores</h3>
          {STORES.map((s, i) => (
            <div key={i} className="py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm">{s.name}</span>
                <span className="text-xs font-bold" style={{ color: C.success }}>{s.trend}</span>
              </div>
              <div className="text-xs mb-1" style={{ color: C.muted }}>{s.country} · {s.category}</div>
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: C.muted }}>{s.sellers} sellers</span>
                <span style={{ color: C.primary, fontWeight: 600 }}>{s.gmv}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
