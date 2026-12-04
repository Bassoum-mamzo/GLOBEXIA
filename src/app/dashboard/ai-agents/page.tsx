"use client";
import { useState } from "react";
import { Bot, Send, Play, CheckCircle, Loader, ChevronRight } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const AGENTS = [
  { id: 1, name: "Global Research", desc: "Deep research on any company, market or sector worldwide.", color: "#3B82F6" },
  { id: 2, name: "Market Intelligence", desc: "Real-time market sizing, trends and competitive landscape.", color: "#06B6D4" },
  { id: 3, name: "Buyer Finder", desc: "AI-powered discovery of qualified buyers for your products.", color: "#10B981" },
  { id: 4, name: "Supplier Finder", desc: "Find vetted suppliers globally with quality certifications.", color: "#8B5CF6" },
  { id: 5, name: "Trade Intelligence", desc: "Import/export data, tariffs, regulations and trade flows.", color: "#F59E0B" },
  { id: 6, name: "Competitor Analysis", desc: "Track competitors' strategies, pricing and market share.", color: "#EF4444" },
  { id: 7, name: "E-commerce", desc: "Find winning products and top stores across platforms.", color: "#06B6D4" },
  { id: 8, name: "Advertising", desc: "Analyze ad creatives, spending and performance metrics.", color: "#F97316" },
  { id: 9, name: "Financial Intelligence", desc: "Financial health scoring and investment opportunity detection.", color: "#10B981" },
  { id: 10, name: "Opportunity Finder", desc: "Scan markets for high-ROI business opportunities.", color: "#3B82F6" },
  { id: 11, name: "Risk Analysis", desc: "Political, economic and market risk assessment.", color: "#EF4444" },
  { id: 12, name: "Business Growth", desc: "AI-generated growth strategies and expansion plans.", color: "#8B5CF6" },
];

type Msg = { role: "user" | "agent"; text: string };

const SAMPLE_RESPONSES: Record<number, string> = {
  1: "I've completed a deep research analysis. Found 2,340 companies matching your criteria across 47 markets. Top opportunities identified in Nigeria (Tech sector), Morocco (Manufacturing), and Kenya (Logistics). Full report ready.",
  2: "Market intelligence scan complete. The West African e-commerce market is valued at $12.4B, growing at 34% YoY. Key players: Jumia (22% share), Konga (11%), emerging D2C brands (67%). Mobile-first penetration at 89%.",
  3: "Buyer discovery complete. Identified 847 qualified buyers in your target markets. Top 10 high-value buyers exported to your profile. Average match score: 87%. Ready to export contact list.",
};

export default function AiAgentsPage() {
  const [selected, setSelected] = useState(AGENTS[0]);
  const [messages, setMessages] = useState<Msg[]>([{ role: "agent", text: `Hello! I'm the ${AGENTS[0].name} agent. How can I help you today?` }]);
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);

  const selectAgent = (agent: typeof AGENTS[0]) => {
    setSelected(agent);
    setMessages([{ role: "agent", text: `Hello! I'm the ${agent.name} agent. How can I help you today?` }]);
  };

  const sendMsg = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setRunning(true);
    setTimeout(() => {
      const reply = SAMPLE_RESPONSES[selected.id] || `Analysis complete. I've processed your request regarding "${userMsg.text}". Found 234 relevant data points across 18 markets. Top insights ready for review.`;
      setMessages(prev => [...prev, { role: "agent", text: reply }]);
      setRunning(false);
    }, 1800);
  };

  const runAgent = () => {
    setRunning(true);
    setMessages(prev => [...prev, { role: "agent", text: `Running ${selected.name} agent with default parameters...` }]);
    setTimeout(() => {
      const reply = SAMPLE_RESPONSES[selected.id] || "Agent run complete. 312 results found. Click 'View Full Report' to see the complete analysis.";
      setMessages(prev => [...prev, { role: "agent", text: reply }]);
      setRunning(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">AI Agent Center</h1>
        <span style={{ color: C.muted, fontSize: 13 }}>12 specialized AI agents for global intelligence</span>
      </div>

      <div className="flex gap-6 h-[calc(100vh-160px)]">
        {/* Agent List */}
        <div className="w-72 overflow-y-auto flex flex-col gap-2">
          {AGENTS.map(agent => (
            <button key={agent.id} onClick={() => selectAgent(agent)} className="p-3 rounded-xl text-left transition-all flex items-center gap-3" style={{ background: selected.id === agent.id ? agent.color + "22" : C.card, border: `1px solid ${selected.id === agent.id ? agent.color : C.border}` }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: agent.color + "22" }}><Bot size={18} style={{ color: agent.color }} /></div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">{agent.name}</div>
                <div className="text-xs truncate mt-0.5" style={{ color: C.muted }}>{agent.desc}</div>
              </div>
              {selected.id === agent.id && <ChevronRight size={14} style={{ color: agent.color }} />}
            </button>
          ))}
        </div>

        {/* Right Panel */}
        <div className="flex-1 flex flex-col rounded-xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          {/* Header */}
          <div className="p-5 flex items-center justify-between" style={{ borderBottom: `1px solid ${C.border}` }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: selected.color + "22" }}><Bot size={22} style={{ color: selected.color }} /></div>
              <div>
                <div className="font-bold">{selected.name}</div>
                <div className="text-xs" style={{ color: C.muted }}>{selected.desc}</div>
              </div>
            </div>
            <button onClick={runAgent} disabled={running} className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm" style={{ background: selected.color, color: "#fff", opacity: running ? 0.7 : 1 }}>
              {running ? <Loader size={15} className="animate-spin" /> : <Play size={15} />}
              Run Agent
            </button>
          </div>

          {/* Chat */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className="max-w-[80%] px-4 py-3 rounded-xl text-sm" style={{ background: msg.role === "user" ? selected.color : C.bg, color: C.text }}>
                  {msg.role === "agent" && <div className="flex items-center gap-2 mb-1"><CheckCircle size={13} style={{ color: selected.color }} /><span className="text-xs font-semibold" style={{ color: selected.color }}>{selected.name}</span></div>}
                  {msg.text}
                </div>
              </div>
            ))}
            {running && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-xl flex items-center gap-2" style={{ background: C.bg }}><Loader size={14} className="animate-spin" style={{ color: selected.color }} /><span className="text-sm" style={{ color: C.muted }}>Processing...</span></div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 flex gap-3" style={{ borderTop: `1px solid ${C.border}` }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} placeholder={`Ask ${selected.name} anything...`} className="flex-1 px-4 py-2 rounded-lg bg-transparent outline-none text-sm" style={{ border: `1px solid ${C.border}`, color: C.text }} />
            <button onClick={sendMsg} disabled={running || !input.trim()} className="px-4 py-2 rounded-lg" style={{ background: selected.color, color: "#fff", opacity: running || !input.trim() ? 0.5 : 1 }}><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
