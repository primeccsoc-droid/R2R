"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Megaphone, Users, Send, Clock, CheckCircle2, Cpu, ShieldCheck,
  Filter, Plus, BarChart3
} from "lucide-react";

type Campaign = {
  id: string;
  name: string;
  channel: "Email" | "WhatsApp" | "In-App";
  audience: string;
  status: "Draft" | "AI Ready" | "Pending Approval" | "Live";
  aiCopy: string;
  approvalNeeded: boolean;
};

const initialCampaigns: Campaign[] = [
  {
    id: "CMP-501",
    name: "Trial Day 10 — Upgrade Offer",
    channel: "WhatsApp",
    audience: "Trial users (Day 10)",
    status: "Pending Approval",
    aiCopy: "Hi {{name}}, your trial ends in 4 days. Upgrade now and get 20% off your first month.",
    approvalNeeded: true,
  },
  {
    id: "CMP-502",
    name: "Feature Update — R2R Builder",
    channel: "Email",
    audience: "Active Pro users",
    status: "AI Ready",
    aiCopy: "Introducing R2R Builder: turn ideas into full architecture blueprints in seconds.",
    approvalNeeded: false,
  },
  {
    id: "CMP-503",
    name: "Win-back — Inactive 30 days",
    channel: "Email",
    audience: "Churned users",
    status: "Draft",
    aiCopy: "We've added new multi-tenancy templates. Come back and see what's new.",
    approvalNeeded: false,
  },
];

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [filter, setFilter] = useState<"All" | "Pending Approval" | "Live">("All");

  const filtered = campaigns.filter((c) => {
    if (filter === "All") return true;
    if (filter === "Pending Approval") return c.status === "Pending Approval";
    return c.status === "Live";
  });

  function approve(id: string) {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Live", approvalNeeded: false } : c))
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">CAMPAIGNS</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5">
          <ShieldCheck size={12}/> 90% AI · 10% Human Approval
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          Marketing campaigns, <span className="text-blue-400">with precision.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-sm max-w-2xl">
          AI builds audience segments and drafts copy. You approve the final send.
        </p>
      </section>

      {/* Summary Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-8 grid md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Active Campaigns</p>
          <p className="text-2xl font-bold mt-1">3</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">AI Ready</p>
          <p className="text-2xl font-bold mt-1 text-blue-400">2</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Pending Approval</p>
          <p className="text-2xl font-bold mt-1 text-amber-400">1</p>
        </div>
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
          <p className="text-xs text-zinc-500">Open Rate</p>
          <p className="text-2xl font-bold mt-1 text-emerald-400">42%</p>
        </div>
      </section>

      {/* Campaigns List */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Megaphone size={18} className="text-blue-400"/> Campaigns
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <Filter size={13} className="text-zinc-500"/>
            {(["All", "Pending Approval", "Live"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg border transition
                  ${filter === f ? "bg-blue-600 text-white border-blue-500" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono text-zinc-400">{c.id}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">{c.channel}</span>
                  <span className="text-[11px] text-zinc-500 flex items-center gap-1"><Users size={11}/> {c.audience}</span>
                </div>
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                  <Cpu size={12} className="text-blue-400"/> AI Copy: {c.aiCopy}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`text-[11px] px-2.5 py-1 rounded-lg font-medium
                  ${c.status === "Live" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                    c.status === "Pending Approval" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                    "bg-blue-500/10 text-blue-400 border border-blue-500/30"}`}>
                  {c.status}
                </span>
                {c.approvalNeeded ? (
                  <button onClick={() => approve(c.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 size={14}/> Approve &amp; Launch
                  </button>
                ) : (
                  <span className="text-[11px] text-zinc-500 flex items-center gap-1"><Clock size={12}/> Automated</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Create CTA */}
        <div className="mt-8 text-center">
          <button className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 text-sm px-5 py-2.5 rounded-xl text-zinc-300">
            <Plus size={15}/> Create New Campaign
          </button>
        </div>
      </section>
    </main>
  );
}

