"use client";
import { useState } from "react";
import { Bell, Users, Truck, TrendingUp, BarChart2, DollarSign, AlertTriangle, CheckCircle, Circle } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const ALERT_TYPES = [
  { label: "Buyers", icon: Users, color: "#3B82F6", count: 12 },
  { label: "Suppliers", icon: Truck, color: "#10B981", count: 8 },
  { label: "Trade", icon: TrendingUp, color: "#06B6D4", count: 15 },
  { label: "Trends", icon: BarChart2, color: "#8B5CF6", count: 7 },
  { label: "Price", icon: DollarSign, color: "#F59E0B", count: 11 },
  { label: "Risk", icon: AlertTriangle, color: "#EF4444", count: 5 },
];

const ALERTS_DATA = [
  { id: 1, type: "Buyers", title: "New buyers identified in Nigeria — Textile sector", detail: "14 new high-value buyers found matching your criteria. Average match score: 87.", severity: "High", time: "5 min ago", read: false },
  { id: 2, type: "Risk", title: "Currency volatility alert — Nigerian Naira", detail: "NGN/USD fluctuation +3.2%. May impact USD-denominated contracts.", severity: "High", time: "18 min ago", read: false },
  { id: 3, type: "Trade", title: "AfCFTA corridor update — zero-tariff expansion", detail: "12 new product categories added to zero-tariff list under AfCFTA.", severity: "Medium", time: "1h ago", read: false },
  { id: 4, type: "Trends", title: "E-commerce surge in East Africa", detail: "Mobile commerce up +34% YoY across Kenya, Tanzania, Uganda.", severity: "Medium", time: "2h ago", read: true },
  { id: 5, type: "Price", title: "Cocoa prices — 3-month high", detail: "Cocoa futures at $3,840/MT, highest since September. Ghana, Ivory Coast affected.", severity: "Medium", time: "3h ago", read: false },
  { id: 6, type: "Suppliers", title: "New verified supplier — Ethiopia coffee", detail: "3 Fairtrade-certified coffee exporters added to Supplier Intelligence.", severity: "Low", time: "4h ago", read: true },
  { id: 7, type: "Buyers", title: "High-value buyer alert — Morocco import demand", detail: "7 Moroccan distributors actively sourcing electronics components.", severity: "High", time: "5h ago", read: true },
  { id: 8, type: "Risk", title: "Political stability index update — Mali", detail: "Risk score revised upward from 62 to 71. Monitor trade exposure.", severity: "High", time: "6h ago", read: false },
  { id: 9, type: "Trade", title: "New import regulations — South Africa", detail: "Updated tariff schedule effective Q1 2027. 23 HS codes impacted.", severity: "Medium", time: "8h ago", read: true },
  { id: 10, type: "Price", title: "Palm oil price correction — West Africa", detail: "Palm oil prices down 4.1% from recent peak. Buy window may be opening.", severity: "Low", time: "12h ago", read: true },
];

export default function AlertsPage() {
  const [activeType, setActiveType] = useState("All");
  const [alerts, setAlerts] = useState(ALERTS_DATA);

  const filtered = activeType === "All" ? alerts : alerts.filter(a => a.type === activeType);
  const unread = alerts.filter(a => !a.read).length;

  const markRead = (id: number) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  const markAllRead = () => setAlerts(prev => prev.map(a => ({ ...a, read: true })));

  const sevColor = (s: string) => s === "High" ? C.danger : s === "Medium" ? C.warning : C.success;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
          <h1 className="text-2xl font-bold">Monitoring & Alerts</h1>
          {unread > 0 && <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: C.danger, color: "#fff" }}>{unread} unread</span>}
        </div>
        {unread > 0 && <button onClick={markAllRead} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: C.card, border: `1px solid ${C.border}`, color: C.muted }}>Mark all as read</button>}
      </div>

      {/* Alert Type Cards */}
      <div className="grid grid-cols-6 gap-3 mb-6">
        {[{ label: "All", icon: Bell, color: C.primary, count: alerts.length }, ...ALERT_TYPES].map(({ label, icon: Icon, color, count }) => (
          <button key={label} onClick={() => setActiveType(label)} className="p-4 rounded-xl text-left transition-colors" style={{ background: activeType === label ? color + "22" : C.card, border: `1px solid ${activeType === label ? color : C.border}` }}>
            <div className="flex items-center justify-between mb-2">
              <Icon size={18} style={{ color }} />
              <span className="text-xs font-bold px-1.5 py-0.5 rounded-full" style={{ background: color + "22", color }}>{count}</span>
            </div>
            <div className="text-sm font-semibold">{label}</div>
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="flex flex-col gap-3">
        {filtered.map(alert => (
          <div key={alert.id} className="p-4 rounded-xl flex items-start gap-4 transition-colors" style={{ background: alert.read ? C.card : C.card, border: `1px solid ${alert.read ? C.border : sevColor(alert.severity) + "44"}`, opacity: alert.read ? 0.75 : 1 }}>
            <div className="mt-0.5">
              {alert.read ? <CheckCircle size={18} style={{ color: C.muted }} /> : <Circle size={18} style={{ color: sevColor(alert.severity) }} />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-semibold text-sm">{alert.title}</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: sevColor(alert.severity) + "22", color: sevColor(alert.severity) }}>{alert.severity}</span>
                <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.border, color: C.muted }}>{alert.type}</span>
              </div>
              <p className="text-sm mb-2" style={{ color: C.muted }}>{alert.detail}</p>
              <span className="text-xs" style={{ color: C.muted }}>{alert.time}</span>
            </div>
            {!alert.read && <button onClick={() => markRead(alert.id)} className="text-xs px-3 py-1.5 rounded-lg" style={{ background: C.primary + "22", color: C.primary, border: `1px solid ${C.primary}44` }}>Mark Read</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
