"use client";
import { useState } from "react";
import { Code, Key, Zap, Globe, Copy, CheckCircle } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const ENDPOINTS = [
  { method: "GET", path: "/v1/companies/search", desc: "Search African companies by keyword, sector, country", auth: true },
  { method: "GET", path: "/v1/buyers/discover", desc: "Discover qualified buyers matching your product profile", auth: true },
  { method: "GET", path: "/v1/suppliers/find", desc: "Find vetted suppliers by product and certification", auth: true },
  { method: "GET", path: "/v1/markets/{country}", desc: "Get market intelligence for a specific country", auth: true },
  { method: "GET", path: "/v1/trade/flows", desc: "Query import/export trade flows by HS code", auth: true },
  { method: "POST", path: "/v1/ai-agent/run", desc: "Execute an AI intelligence agent asynchronously", auth: true },
  { method: "GET", path: "/v1/opportunities", desc: "Retrieve scored business opportunities", auth: true },
  { method: "GET", path: "/v1/risk/{country}", desc: "Get risk scores for a specific market", auth: true },
];

const SAMPLE = `curl -X GET "https://api.globexia.com/v1/buyers/discover?sector=agriculture&country=nigeria&limit=10" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`;

export default function APIPage() {
  const [copied, setCopied] = useState(false);

  const copy = () => { navigator.clipboard.writeText(SAMPLE); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const methodColor = (m: string) => ({ GET: C.success, POST: C.warning, PUT: C.primary, DELETE: C.danger }[m] || C.muted);

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">API & Developers</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>Integrate GLOBEXIA intelligence into your applications</span>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "API Calls/month", value: "2.4M", icon: Zap, color: C.warning },
          { label: "Active Keys", value: "3", icon: Key, color: C.primary },
          { label: "Endpoints", value: "24", icon: Code, color: C.cyan },
          { label: "Uptime", value: "99.9%", icon: Globe, color: C.success },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="flex items-center justify-between mb-2"><span style={{ color: C.muted, fontSize: 12 }}>{label}</span><Icon size={16} style={{ color }} /></div>
            <div className="text-2xl font-bold">{value}</div>
          </div>
        ))}
      </div>

      {/* API Key */}
      <div className="p-5 rounded-xl mb-6 flex items-center justify-between" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div>
          <div className="text-sm font-semibold mb-1">Your API Key</div>
          <code className="text-sm" style={{ color: C.cyan, fontFamily: "monospace" }}>gx_live_sk_••••••••••••••••••••••••••••••2f8a</code>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg text-sm" style={{ background: C.primary + "22", color: C.primary, border: `1px solid ${C.primary}44` }}>Reveal Key</button>
          <button className="px-4 py-2 rounded-lg text-sm" style={{ background: C.card, color: C.muted, border: `1px solid ${C.border}` }}>Regenerate</button>
        </div>
      </div>

      {/* Sample */}
      <div className="p-5 rounded-xl mb-6" style={{ background: "#0A0F1A", border: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold" style={{ color: C.cyan }}>Quick Start Example</span>
          <button onClick={copy} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg" style={{ background: C.card, color: copied ? C.success : C.muted }}>
            {copied ? <CheckCircle size={12} /> : <Copy size={12} />}{copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre className="text-xs overflow-x-auto" style={{ color: C.success, fontFamily: "monospace", lineHeight: 1.6 }}>{SAMPLE}</pre>
      </div>

      {/* Endpoints */}
      <div className="rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}><h3 className="font-semibold">API Endpoints</h3></div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Method", "Endpoint", "Description", "Auth"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {ENDPOINTS.map((e, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }} className="hover:bg-white/5">
                <td className="px-5 py-3"><span className="px-2 py-1 rounded text-xs font-bold" style={{ background: methodColor(e.method) + "22", color: methodColor(e.method) }}>{e.method}</span></td>
                <td className="px-5 py-3"><code className="text-xs" style={{ color: C.cyan, fontFamily: "monospace" }}>{e.path}</code></td>
                <td className="px-5 py-3 text-xs" style={{ color: C.muted }}>{e.desc}</td>
                <td className="px-5 py-3"><span className="text-xs" style={{ color: C.success }}>Bearer Token</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
