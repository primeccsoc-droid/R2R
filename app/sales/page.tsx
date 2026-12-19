"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  TrendingUp, Users, Target, CheckCircle2, Cpu, ShieldCheck,
  Filter, ArrowRight, Mail, Clock
} from "lucide-react";

type Lead = {
  id: string;
  company: string;
  contact: string;
  stage: "New" | "Qualified" | "Proposal" | "Negotiation" | "Closed";
  value: string;
  aiScore: number;
  aiAction: string;
  approvalNeeded: boolean;
};

const initialLeads: Lead[] = [
  {
    id: "LD-101",
    company: "Acme Corp",
    contact: "Rohan Mehta",
    stage: "Qualified",
    value: "$12,000 ARR",
    aiScore: 87,
    aiAction: "Send tailored proposal (Enterprise plan).",
    approvalNeeded: true,
  },
  {
    id: "LD-102",
    company: "NovaTech",
    contact: "Sneha Iyer",
    stage: "Proposal",
    value: "$4,800 ARR",
    aiScore: 64,
    aiAction: "Follow up in 3 days with pricing FAQ.",
    approvalNeeded: false,
  },
  {
    id: "LD-103",
    company: "FinEdge",
    contact: "Amit Patel",
    stage: "New",
    value: "$2,400 ARR",
    aiScore: 42,
    aiAction: "Nurture sequence: 3 educational emails.",
    approvalNeeded: false,
  },
];

export default function SalesFlowPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [filter, setFilter] = useState<"All" | "High Score" | "Approval Needed">("All");

  const filtered = leads.filter((l) => {
    if (filter === "All") return true;
    if (filter === "High Score") return l.aiScore >= 70;
    return l.approvalNeeded;
  });

  function approve(id: string) {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, approvalNeeded: false } : l))
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">SALESFLOW</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5">
          <ShieldCheck size={12}/> 90% AI · 10% Human Approval
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          Sales pipeline, <span className="text-blue-400">prioritized by AI.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-sm max-w-2xl">
          AI scores every lead and drafts next steps. You approve the high-value actions.
        </p>
      </section>

      {/* Summary Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-8 grid md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Total Pipeline</p>
          <p className="text-2xl font-bold mt-1">$19,200</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">High-Score Leads</p>
          <p className="text-2xl font-bold mt-1 text-blue-400">2</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Pending Approval</p>
          <p className="text-2xl font-bold mt-1 text-amber-400">1</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Win Rate</p>
          <p className="text-2xl font-bold mt-1 text-emerald-400">32%</p>
        </div>
      </section>

      {/* Leads */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Users size={18} className="text-blue-400"/> Leads &amp; Opportunities
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <Filter size={13} className="text-zinc-500"/>
            {(["All", "High Score", "Approval Needed"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg border transition
                  ${filter === f ? "bg-blue-600 text-white border-blue-500" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((l, i) => (
            <motion.div key={l.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono text-zinc-400">{l.id}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">{l.stage}</span>
                  <span className="text-[11px] text-zinc-500">{l.value}</span>
                </div>
                <p className="text-sm font-semibold">{l.company} — {l.contact}</p>
                <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                  <Cpu size={12} className="text-blue-400"/> AI: {l.aiAction}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-[11px] text-zinc-500">AI Score</p>
                  <p className={`text-xl font-bold ${l.aiScore >= 70 ? "text-emerald-400" : l.aiScore >= 50 ? "text-blue-400" : "text-zinc-400"}`}>
                    {l.aiScore}
                  </p>
                </div>
                {l.approvalNeeded ? (
                  <button onClick={() => approve(l.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 size={14}/> Approve Action
                  </button>
                ) : (
                  <span className="text-[11px] text-zinc-500 flex items-center gap-1"><Clock size={12}/> Automated</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

