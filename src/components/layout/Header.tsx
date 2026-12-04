"use client";

import { useState } from "react";
import { Search, Bell, ChevronDown, Globe, Sparkles, Zap } from "lucide-react";

export default function Header() {
  const [search, setSearch] = useState("");

  return (
    <header className="fixed top-0 right-0 left-64 h-16 flex items-center justify-between px-6 z-20"
      style={{ background: "rgba(8,13,24,0.95)", borderBottom: "1px solid #23324A", backdropFilter: "blur(12px)" }}>

      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="flex items-center gap-3 px-4 py-2 rounded-xl"
          style={{ background: "#111C2E", border: "1px solid #23324A" }}>
          <Search size={15} style={{ color: "#94A3B8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies, buyers, suppliers, markets…"
            className="flex-1 bg-transparent text-sm outline-none" style={{ color: "#F8FAFC" }} />
          <span className="text-xs" style={{ color: "#23324A" }}>⌘K</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 ml-6">
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-white/5"
          style={{ background: "#111C2E", border: "1px solid #23324A", color: "#94A3B8" }}>
          <Globe size={14} /><span>All Countries</span><ChevronDown size={12} />
        </button>

        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-white/5"
          style={{ background: "#111C2E", border: "1px solid #23324A", color: "#94A3B8" }}>
          <span>All Sectors</span><ChevronDown size={12} />
        </button>

        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.2))", border: "1px solid rgba(59,130,246,0.4)", color: "#06B6D4" }}>
          <Sparkles size={14} /><span>AI Assistant</span>
        </button>

        <button className="relative p-2 rounded-lg hover:bg-white/5" style={{ color: "#94A3B8" }}>
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: "#3B82F6" }} />
        </button>

        <button className="flex items-center gap-1 px-2 py-2 rounded-lg text-sm hover:bg-white/5" style={{ color: "#94A3B8" }}>
          EN <ChevronDown size={12} />
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #3B82F6, #06B6D4)", color: "white" }}>
          <Zap size={13} /> Upgrade
        </button>

        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
          style={{ background: "linear-gradient(135deg, #3B82F6, #06B6D4)", color: "white" }}>D</div>
      </div>
    </header>
  );
}
