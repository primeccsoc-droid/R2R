"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Plug, Search, CheckCircle2, ArrowRight, ShieldCheck, Zap
} from "lucide-react";

const integrations = [
  { name: "Cloudflare Workers", category: "Infrastructure", desc: "Edge runtime for APIs and private routing.", status: "Connected" },
  { name: "Cloudflare D1", category: "Database", desc: "SQLite at edge for SaaS truth data.", status: "Connected" },
  { name: "Cloudflare R2", category: "Storage", desc: "Uploads, exports, and backups.", status: "Ready" },
  { name: "Hugging Face", category: "AI Model", desc: "Qwen3-8B LoRA endpoint for Ask & Builder.", status: "Pending Setup" },
  { name: "Stripe", category: "Payments", desc: "Global subscriptions and billing.", status: "Ready" },
  { name: "Razorpay", category: "Payments", desc: "India payments with UPI and GST.", status: "Ready" },
  { name: "Slack", category: "Communication", desc: "Alerts for approvals and incidents.", status: "Ready" },
  { name: "Supabase", category: "Database", desc: "Optional Postgres and auth provider.", status: "Ready" },
  { name: "Vercel", category: "Hosting", desc: "Preview deployments for frontend builds.", status: "Ready" },
  { name: "Resend", category: "Email", desc: "Transactional emails and notifications.", status: "Ready" },
];

export default function IntegrationsPage() {
  const [query, setQuery] = useState("");

  const filtered = integrations.filter(
    (i) =>
      i.name.toLowerCase().includes(query.toLowerCase()) ||
      i.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">INTEGRATIONS</span></Link>
        <Link href="/dashboard" className="text-sm text-zinc-400 hover:text-white">Back to Dashboard</Link>
      </nav>

      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          Connect your <span className="text-blue-400">stack.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-sm max-w-2xl mx-auto">
          R2R integrates with the tools you already use—deployed privately on the edge.
        </p>

        <div className="mt-6 max-w-md mx-auto flex items-center bg-zinc-900 border border-zinc-800 rounded-xl px-3">
          <Search size={15} className="text-zinc-500"/>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search integrations..."
            className="w-full bg-transparent px-3 py-2.5 text-sm focus:outline-none"
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((it, i) => (
            <motion.div key={it.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">{it.category}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full border
                    ${it.status === "Connected" ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10" :
                      it.status === "Pending Setup" ? "border-amber-500/40 text-amber-400 bg-amber-500/10" :
                      "border-blue-500/40 text-blue-400 bg-blue-500/10"}`}>
                    {it.status}
                  </span>
                </div>
                <h3 className="font-semibold text-base flex items-center gap-2">
                  <Plug size={15} className="text-blue-400"/> {it.name}
                </h3>
                <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">{it.desc}</p>
              </div>
              <button className="mt-4 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1.5">
                Manage integration <ArrowRight size={13}/>
              </button>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-zinc-500 mt-12">No integrations match your search.</p>
        )}

        <div className="mt-12 grid md:grid-cols-2 gap-4">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <ShieldCheck className="text-blue-400 mt-0.5" size={18}/>
            <div>
              <b className="text-sm">Private by default</b>
              <p className="text-xs text-zinc-400 mt-1">All integration secrets stay encrypted in Cloudflare Worker secrets.</p>
            </div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Zap className="text-blue-400 mt-0.5" size={18}/>
            <div>
              <b className="text-sm">Webhook ready</b>
              <p className="text-xs text-zinc-400 mt-1">Events from Stripe, Razorpay, and Slack are forwarded securely.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

