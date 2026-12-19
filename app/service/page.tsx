"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LifeBuoy, AlertTriangle, CheckCircle2, Clock, Cpu, ShieldCheck,
  ArrowRight, Plus, Filter
} from "lucide-react";

type Ticket = {
  id: string;
  title: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "AI Triage" | "Pending Approval" | "Resolved";
  sla: string;
  aiSuggestion: string;
};

const initialTickets: Ticket[] = [
  {
    id: "INC-4821",
    title: "VPN access not working for remote team",
    priority: "High",
    status: "Pending Approval",
    sla: "2h 15m left",
    aiSuggestion: "Reset VPN profile + verify MFA. Confidence 92%.",
  },
  {
    id: "INC-4822",
    title: "Azure VM disk full on prod-server-01",
    priority: "High",
    status: "AI Triage",
    sla: "1h 40m left",
    aiSuggestion: "Expand disk + clean temp files. Confidence 88%.",
  },
  {
    id: "INC-4823",
    title: "New employee laptop setup",
    priority: "Medium",
    status: "Open",
    sla: "8h left",
    aiSuggestion: "Assign onboarding kit. Confidence 95%.",
  },
];

export default function ServiceDeskPage() {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [filter, setFilter] = useState<"All" | "High" | "Pending Approval">("All");

  const filtered = tickets.filter((t) => {
    if (filter === "All") return true;
    if (filter === "High") return t.priority === "High";
    return t.status === "Pending Approval";
  });

  function approve(id: string) {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "Resolved" } : t))
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">SERVICEDESK</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5">
          <ShieldCheck size={12}/> 90% AI · 10% Human Approval
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          IT Service Management, <span className="text-blue-400">AI-powered.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-sm max-w-2xl">
          Incidents, service requests, SLAs, and AI triage—with human approval where it matters.
        </p>
      </section>

      {/* Summary Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-8 grid md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Open Incidents</p>
          <p className="text-2xl font-bold mt-1">3</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">AI Triage Active</p>
          <p className="text-2xl font-bold mt-1 text-blue-400">2</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Pending Approval</p>
          <p className="text-2xl font-bold mt-1 text-amber-400">1</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">SLA Compliance</p>
          <p className="text-2xl font-bold mt-1 text-emerald-400">98%</p>
        </div>
      </section>

      {/* Tickets */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <LifeBuoy size={18} className="text-blue-400"/> Active Tickets
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <Filter size={13} className="text-zinc-500"/>
            {(["All", "High", "Pending Approval"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg border transition
                  ${filter === f ? "bg-blue-600 text-white border-blue-500" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">{t.id}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full border
                    ${t.priority === "High" ? "border-red-500/40 text-red-400 bg-red-500/10" :
                      t.priority === "Medium" ? "border-amber-500/40 text-amber-400 bg-amber-500/10" :
                      "border-zinc-700 text-zinc-400 bg-zinc-800/50"}`}>
                    {t.priority}
                  </span>
                  <span className="text-[11px] text-zinc-500 flex items-center gap-1"><Clock size={11}/> {t.sla}</span>
                </div>
                <p className="text-sm font-medium">{t.title}</p>
                <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                  <Cpu size={12} className="text-blue-400"/> AI: {t.aiSuggestion}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`text-[11px] px-2.5 py-1 rounded-lg font-medium
                  ${t.status === "Resolved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                    t.status === "Pending Approval" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                    "bg-blue-500/10 text-blue-400 border border-blue-500/30"}`}>
                  {t.status}
                </span>
                {t.status === "Pending Approval" && (
                  <button onClick={() => approve(t.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 size={14}/> Approve
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add ticket CTA */}
        <div className="mt-8 text-center">
          <button className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 text-sm px-5 py-2.5 rounded-xl text-zinc-300">
            <Plus size={15}/> Create New Incident
          </button>
        </div>
      </section>
    </main>
  );
}

