"use client";
import { useState } from "react";
import { Globe, TrendingUp, TrendingDown, Minus, Bot, Newspaper } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const REGIONS = ["All", "West Africa", "East Africa", "North Africa", "Southern Africa", "Central Africa", "Global"];

const sentimentData = [
  { day: "Mon", positive: 62, neutral: 24, negative: 14 },
  { day: "Tue", positive: 58, neutral: 28, negative: 14 },
  { day: "Wed", positive: 65, neutral: 22, negative: 13 },
  { day: "Thu", positive: 70, neutral: 20, negative: 10 },
  { day: "Fri", positive: 68, neutral: 21, negative: 11 },
  { day: "Sat", positive: 72, neutral: 18, negative: 10 },
  { day: "Sun", positive: 75, neutral: 17, negative: 8 },
];

const NEWS = [
  { title: "AfCFTA Accelerates Intra-African Trade with New Digital Corridor", region: "Pan-Africa", sentiment: "positive", time: "12 min ago", snippet: "The African Continental Free Trade Area has launched a digital trade corridor connecting 28 member states, reducing customs processing time by 60%." },
  { title: "Nigeria Tech Ecosystem Attracts $840M in Q4 2026 Venture Capital", region: "West Africa", sentiment: "positive", time: "35 min ago", snippet: "Lagos-based startups dominate African VC funding with 34% market share. Fintech and agritech lead investment categories." },
  { title: "East African Community Implements New Freight Standards", region: "East Africa", sentiment: "neutral", time: "1h ago", snippet: "New logistics regulations across EAC member states come into effect January 2027. 240+ shipping companies affected." },
  { title: "Cocoa Price Volatility Challenges West African Exporters", region: "West Africa", sentiment: "negative", time: "2h ago", snippet: "Cocoa futures swing 8% in 48 hours amid weather concerns in Ghana and Côte d'Ivoire. Exporters urged to hedge exposure." },
  { title: "Morocco's Green Hydrogen Initiative Draws European Investors", region: "North Africa", sentiment: "positive", time: "3h ago", snippet: "€2.4B investment commitment from EU partners for Morocco's Atlantic Dunes hydrogen project. First shipments expected 2028." },
  { title: "South Africa Mining Output Rebounds in Q3 2026", region: "Southern Africa", sentiment: "positive", time: "4h ago", snippet: "Platinum group metals output rises 12% QoQ as new processing facilities come online in Limpopo province." },
];

const AI_INSIGHTS = [
  { text: "Sentiment trending positive (+8%) across East Africa — opportunity window for new market entry in logistics and FMCG sectors.", confidence: 91 },
  { text: "AI detects correlation between cocoa price drops and increased buyer activity from European confectionery companies.", confidence: 88 },
  { text: "Pattern recognition: AfCFTA announcements consistently spike trade search volume by 24% within 48 hours.", confidence: 85 },
  { text: "Predicted: North Africa will attract $12B+ in green energy FDI over next 24 months based on current policy signals.", confidence: 82 },
];

export default function GlobalIntelligencePage() {
  const [region, setRegion] = useState("All");

  const filtered = region === "All" ? NEWS : NEWS.filter(n => n.region === region || n.region === "Pan-Africa");
  const sentColor = (s: string) => s === "positive" ? C.success : s === "negative" ? C.danger : C.muted;
  const SentIcon = (s: string) => s === "positive" ? TrendingUp : s === "negative" ? TrendingDown : Minus;

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Global Intelligence</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>AI-curated news, sentiment analysis & market insights</span>
      </div>

      {/* Region Selector */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {REGIONS.map(r => <button key={r} onClick={() => setRegion(r)} className="px-3 py-1.5 rounded-lg text-sm font-medium" style={{ background: region === r ? C.primary : C.card, color: region === r ? "#fff" : C.muted, border: `1px solid ${region === r ? C.primary : C.border}` }}>{r}</button>)}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Sentiment Chart */}
        <div className="col-span-2 p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <h3 className="font-semibold mb-4">Market Sentiment Trend — 7 Days</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={sentimentData}>
              <defs>
                <linearGradient id="gPos" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.success} stopOpacity={0.3} /><stop offset="95%" stopColor={C.success} stopOpacity={0} /></linearGradient>
                <linearGradient id="gNeg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.danger} stopOpacity={0.3} /><stop offset="95%" stopColor={C.danger} stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="day" tick={{ fill: C.muted, fontSize: 11 }} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} />
              <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }} />
              <Area type="monotone" dataKey="positive" name="Positive" stroke={C.success} fill="url(#gPos)" strokeWidth={2} />
              <Area type="monotone" dataKey="neutral" name="Neutral" stroke={C.muted} fill="transparent" strokeWidth={1} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="negative" name="Negative" stroke={C.danger} fill="url(#gNeg)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insights */}
        <div className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2 mb-4"><Bot size={18} style={{ color: C.cyan }} /><h3 className="font-semibold">AI Insights</h3></div>
          {AI_INSIGHTS.map((ins, i) => (
            <div key={i} className="py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
              <p className="text-xs mb-2" style={{ color: C.text }}>{ins.text}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 rounded-full" style={{ background: C.border }}>
                  <div className="h-1 rounded-full" style={{ width: `${ins.confidence}%`, background: C.cyan }} />
                </div>
                <span className="text-xs font-bold" style={{ color: C.cyan }}>{ins.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* News Feed */}
      <div className="flex flex-col gap-3">
        {filtered.map((n, i) => {
          const Icon = SentIcon(n.sentiment);
          return (
            <div key={i} className="p-5 rounded-xl flex gap-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <div className="mt-1"><Newspaper size={20} style={{ color: C.muted }} /></div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h4 className="font-semibold text-sm">{n.title}</h4>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <Icon size={13} style={{ color: sentColor(n.sentiment) }} />
                    <span className="text-xs capitalize" style={{ color: sentColor(n.sentiment) }}>{n.sentiment}</span>
                  </div>
                </div>
                <p className="text-sm mb-2" style={{ color: C.muted }}>{n.snippet}</p>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: C.primary + "22", color: C.primary }}>{n.region}</span>
                  <span className="text-xs" style={{ color: C.muted }}>{n.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
