"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Check, X, Clock, ShieldCheck, ArrowRight } from "lucide-react";

type Approval = {
  id: number;
  product: string;
  action: string;
  aiConfidence: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
};

const initial: Approval[] = [
  { id: 1, product: "SupportHub", action: "Draft reply to ticket #4821 (billing issue)", aiConfidence: "92%", status: "Pending", createdAt: "2026-12-19 04:10" },
  { id: 2, product: "SalesFlow", action: "Score lead: Acme Corp → 87 (High)", aiConfidence: "88%", status: "Pending", createdAt: "2026-12-19 04:05" },
  { id: 3, product: "Campaigns", action: "Send WhatsApp offer to segment 'Trial Day 10'", aiConfidence: "95%", status: "Pending", createdAt: "2026-12-19 03:58" },
];

export default function ApprovalsPage() {
  const [items, setItems] = useState<Approval[]>(initial);

  function decide(id: number, status: "Approved" | "Rejected") {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
  }

  const pending = items.filter((i) => i.status === "Pending").length;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">APPROVALS</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5"><ShieldCheck size={12}/> 90% AI · 10% Human</div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 pt-12 pb-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-tight">
          Human <span className="text-blue-400">Approval Queue.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-2 text-sm">
          AI handles 90% of the work. Review and approve the final 10% to keep quality and control.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300">
          <Clock size={13}/> {pending} pending approvals
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 space-y-4">
        {items.map((it, i) => (
          <motion.div key={it.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
            className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">{it.product}</span>
                <span className="text-[11px] text-zinc-500">AI Confidence: {it.aiConfidence}</span>
              </div>
              <p className="text-sm font-medium">{it.action}</p>
              <p className="text-xs text-zinc-500 mt-1">{it.createdAt}</p>
            </div>
            <div className="flex items-center gap-2">
              {it.status === "Pending" ? (
                <>
                  <button onClick={() => decide(it.id, "Approved")}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                    <Check size={14}/> Approve
                  </button>
                  <button onClick={() => decide(it.id, "Rejected")}
                    className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                    <X size={14}/> Reject
                  </button>
                </>
              ) : (
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg border
                  ${it.status === "Approved" ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10" : "border-red-500/40 text-red-400 bg-red-500/10"}`}>
                  {it.status}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </section>
    </main>
  );
}

