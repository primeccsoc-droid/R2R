"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { LifeBuoy, Send, Clock, CheckCircle2, ShieldCheck } from "lucide-react";

type Ticket = { id: string; subject: string; status: "Open" | "In Progress" | "Resolved"; createdAt: string; };

export default function SupportTicketPage() {
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [tickets, setTickets] = useState<Ticket[]>([
    { id: "TKT-1001", subject: "Unable to access Builder", status: "In Progress", createdAt: "2026-12-19" },
  ]);

  function submit() {
    if (!subject.trim()) return;
    const id = `TKT-${1000 + tickets.length + 1}`;
    setTickets([{ id, subject, status: "Open", createdAt: new Date().toISOString().slice(0, 10) }, ...tickets]);
    setSubject("");
    setDetails("");
  }

  return (
    <main className="min-h-screen">
      <section className="container-x pt-16 pb-10 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          Customer <span className="text-blue-400">Support.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-sm max-w-xl mx-auto">
          Raise a ticket and our team will respond within 24 hours.
        </p>
      </section>

      <section className="container-x pb-24 grid lg:grid-cols-2 gap-8">
        {/* New Ticket Form */}
        <div className="surface p-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <LifeBuoy size={18} className="text-blue-400"/> New Ticket
          </h2>
          <label className="text-xs text-zinc-400">Subject</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Short summary of the issue"
            className="mt-1 w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm mb-4 focus:outline-none focus:border-blue-500/50"
          />
          <label className="text-xs text-zinc-400">Details</label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
            placeholder="Describe the issue..."
            className="mt-1 w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm mb-4 focus:outline-none focus:border-blue-500/50"
          />
          <button onClick={submit}
            className="btn-primary w-full flex items-center justify-center gap-2 text-sm">
            <Send size={14}/> Submit Ticket
          </button>
        </div>

        {/* Existing Tickets */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Clock size={18} className="text-blue-400"/> Your Tickets
          </h2>
          {tickets.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="surface p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-zinc-400">{t.id} · {t.createdAt}</p>
                <p className="text-sm font-medium">{t.subject}</p>
              </div>
              <span className={`text-[11px] px-2.5 py-1 rounded-lg font-medium
                ${t.status === "Resolved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                  t.status === "In Progress" ? "bg-blue-500/10 text-blue-400 border border-blue-500/30" :
                  "bg-amber-500/10 text-amber-400 border border-amber-500/30"}`}>
                {t.status}
              </span>
            </motion.div>
          ))}
          <p className="text-[11px] text-zinc-500 flex items-center gap-1.5">
            <ShieldCheck size={12}/> All tickets are handled privately and securely.
          </p>
        </div>
      </section>
    </main>
  );
}

