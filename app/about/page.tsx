"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck, Target, Users, Cpu, Building2, ArrowRight,
  CheckCircle2, Globe, Lock, Sparkles
} from "lucide-react";

const vision = "To make enterprise-grade SaaS intelligence and AI automation accessible to every business—from a solo founder in a small town to a global enterprise.";

const mission = [
  { icon: ShieldCheck, title: "Truth-Only Intelligence", desc: "Every answer is source-backed. No founder drama, no guesswork." },
  { icon: Cpu, title: "90% AI + 10% Human Approval", desc: "Small teams operate like large companies—AI automates, humans approve the critical 10%." },
  { icon: Globe, title: "Edge-Native & Private", desc: "Private, fast, and secure deployments on Cloudflare Edge." },
  { icon: Sparkles, title: "Build Fast, Build Right", desc: "From idea to architecture in minutes—so every business can move faster." },
];

const segments = [
  { name: "Solo Founders / Startups", problem: "No large team, limited architecture expertise", solution: "AI Builder + Truth-Only Ask deliver a complete blueprint." },
  { name: "Small Businesses (SMEs)", problem: "Enterprise SaaS is expensive and complex", solution: "Starts at ₹199/month with 90% AI automation." },
  { name: "Industries", problem: "Manual processes, no dedicated IT team", solution: "ServiceDesk, SupportHub, SalesFlow, and Campaigns." },
  { name: "Global Enterprises", problem: "Compliance, SSO, and scale requirements", solution: "Dedicated endpoints, SLA, audit logs, and SSO." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">ABOUT</span></Link>
        <Link href="/ask" className="text-sm text-zinc-400 hover:text-white">Back to Ask</Link>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-12 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-6">
          <Building2 size={14} className="text-blue-400"/> About R2R
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight">
          Built for builders. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Truth-only by design.</span>
        </motion.h1>
      </section>

      {/* Vision */}
      <section className="max-w-4xl mx-auto px-6 pb-12">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 text-center">
          <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">Our Vision</h2>
          <p className="text-lg md:text-xl text-zinc-200 leading-relaxed">{vision}</p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Target size={20} className="text-blue-400"/> Our Mission
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {mission.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={m.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
                className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-blue-400"/>
                </div>
                <h3 className="font-semibold text-base mb-2">{m.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{m.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Who it's for */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Users size={20} className="text-blue-400"/> Who it's for
        </h2>
        <div className="space-y-4">
          {segments.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 grid md:grid-cols-3 gap-4 text-sm">
              <div className="font-semibold text-blue-300">{s.name}</div>
              <div className="text-zinc-400">Problem: {s.problem}</div>
              <div className="text-zinc-300">R2R: {s.solution}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only
      </footer>
    </main>
  );
}
