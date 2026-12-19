"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Headphones, MessageSquare, Clock, CheckCircle2, Cpu, ShieldCheck,
  Filter, Send, AlertCircle
} from "lucide-react";

type Ticket = {
  id: string;
  customer: string;
  subject: string;
  channel: "Email" | "Chat" | "WhatsApp" | "Web";
  status: "Open" | "AI Draft" | "Pending Approval" | "Resolved";
  priority: "High" | "Medium" | "Low";
  aiDraft: string;
};

const initialTickets: Ticket[] = [
  {
    id: "SUP-9121",
    customer: "Ananya Sharma",
    subject: "Payment failed but amount debited",
    channel: "WhatsApp",
    status: "Pending Approval",
    priority: "High",
    aiDraft: "Hi Ananya, we see a temporary hold on your transaction. Refund initiated within 24h. Apologies for the inconvenience.",
  },
  {
    id: "SUP-9122",
    customer: "Rahul Verma",
    subject: "Unable to login after password reset",
    channel: "Chat",
    status: "AI Draft",
    priority: "Medium",
    aiDraft: "Hi Rahul, please clear browser cache and retry. If it persists, we'll reset your session manually.",
  },
  {
    id: "SUP-9123",
    customer: "Acme Corp (Admin)",
    subject: "Invoice copy for Q4",
    channel: "Email",
    status: "Open",
    priority: "Low",
    aiDraft: "Invoice #INV-2045 attached. Let us know if you need any clarification.",
  },
];

export default function SupportHubPage() {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [filter, setFilter] = useState<"All" | "Pending Approval" | "High">("All");
  const [selected, setSelected] = useState<Ticket | null>(initialTickets[0]);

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
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">SUPPORTHUB</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5">
          <ShieldCheck size={12}/> 90% AI · 10% Human Approval
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          Customer Support, <span className="text-blue-400">automated with care.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-sm max-w-2xl">
          Omnichannel ticketing with AI reply drafting and human approval—never send an unverified response.
        </p>
      </section>

      {/* Summary */}
      <section className="max-w-6xl mx-auto px-6 pb-8 grid md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Open Tickets</p>
          <p className="text-2xl font-bold mt-1">3</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">AI Drafts Ready</p>
          <p className="text-2xl font-bold mt-1 text-blue-400">2</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Pending Approval</p>
          <p className="text-2xl font-bold mt-1 text-amber-400">1</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">CSAT Avg</p>
          <p className="text-2xl font-bold mt-1 text-emerald-400">4.8/5</p>
        </div>
      </section>

      {/* Tickets + Detail */}
      <section className="max-w-6xl mx-auto px-6 pb-24 grid lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Headphones size={18} className="text-blue-400"/> Tickets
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

          <div className="space-y-3">
            {filtered.map((t, i) => (
              <motion.button key={t.id} onClick={() => setSelected(t)}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}
                className={`w-full text-left bg-zinc-900/60 border rounded-2xl p-4 transition
                  ${selected?.id === t.id ? "border-blue-500/50" : "border-zinc-800 hover:border-zinc-700"}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-mono text-zinc-400">{t.id} · {t.channel}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border
                    ${t.status === "Pending Approval" ? "border-amber-500/40 text-amber-400 bg-amber-500/10" :
                      t.status === "AI Draft" ? "border-blue-500/40 text-blue-400 bg-blue-500/10" :
                      "border-zinc-700 text-zinc-400 bg-zinc-800/50"}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-sm font-medium">{t.subject}</p>
                <p className="text-xs text-zinc-500 mt-1">{t.customer} · Priority: {t.priority}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 h-fit">
          {selected ? (
            <>
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                <MessageSquare size={13}/> {selected.channel} · {selected.customer}
              </div>
              <h3 className="font-semibold text-base mb-3">{selected.subject}</h3>

              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 leading-relaxed mb-4">
                <p className="text-[11px] text-blue-400 mb-1 flex items-center gap-1"><Cpu size={12}/> AI Draft ({selected.id})</p>
                {selected.aiDraft}
              </div>

              {selected.status === "Pending Approval" ? (
                <button onClick={() => approve(selected.id)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2">
                  <CheckCircle2 size={15}/> Approve & Send
                </button>
              ) : (
                <div className="text-xs text-zinc-500 flex items-center gap-1.5">
                  <AlertCircle size={13}/> Status: {selected.status}
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-zinc-500">Select a ticket to view details.</p>
          )}
        </div>
      </section>
    </main>
  );
}

