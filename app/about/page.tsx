"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck, Target, Users, Cpu, Building2, ArrowRight,
  CheckCircle2, Globe, Lock
} from "lucide-react";

const principles = [
  {
    icon: ShieldCheck,
    title: "Truth-Only",
    desc: "No founder names, no revenue figures, no speculation. Every answer is source-backed and verified.",
  },
  {
    icon: Cpu,
    title: "90% AI + 10% Human Approval",
    desc: "Automation handles the heavy lifting. Human review ensures quality and control where it matters.",
  },
  {
    icon: Lock,
    title: "Private by Design",
    desc: "Isolated workspaces, encrypted secrets, and export-ready data—built for teams that value privacy.",
  },
  {
    icon: Globe,
    title: "Edge-Native",
    desc: "Deployed on Cloudflare Workers and D1 for low-latency global delivery.",
  },
];

const milestones = [
  { year: "2026", title: "R2R Platform v0.1", desc: "Launched Truth-Only SaaS intelligence with 14,030 verified examples." },
  { year: "2026", title: "AI Builder", desc: "Introduced structured blueprint generation for founders and engineering teams." },
  { year: "2026", title: "Human Approval Layer", desc: "Added 90% AI + 10% human-in-the-loop workflow for enterprise-grade reliability." },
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
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-6">
          <Building2 size={14} className="text-blue-400"/> About R2R
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight">
          Built for builders. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Truth-only by design.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-2xl mx-auto text-base md:text-lg">
          R2R is an AI-powered SaaS intelligence platform. We help founders and engineering teams move from idea to architecture—without founder noise or guesswork.
        </motion.p>
      </section>

      {/* Principles */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-5">
        {principles.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div key={p.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-blue-400"/>
              </div>
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target size={20} className="text-blue-400"/> Our Mission
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Most SaaS platforms bury teams in dashboards, tickets, and founder drama. R2R strips that away. We give you verified architecture, business models, and deployment plans—then let AI automate 90% of the work while humans approve the final 10%.
          </p>
          <div className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-start gap-2">
              <CheckCircle2 size={15} className="text-blue-400 mt-0.5"/> No founder data
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-start gap-2">
              <CheckCircle2 size={15} className="text-blue-400 mt-0.5"/> Source-backed answers
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-start gap-2">
              <CheckCircle2 size={15} className="text-blue-400 mt-0.5"/> Private workspaces
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Users size={22} className="text-blue-400"/> Our Journey
        </h2>
        <div className="space-y-4">
          {milestones.map((m, i) => (
            <motion.div key={m.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex items-start gap-4">
              <div className="text-sm font-bold text-blue-400 w-12 shrink-0">{m.year}</div>
              <div>
                <h3 className="font-semibold text-base">{m.title}</h3>
                <p className="text-sm text-zinc-400 mt-1">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/ask"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3 rounded-xl">
            Explore R2R <ArrowRight size={16}/>
          </Link>
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only
      </footer>
    </main>
  );
}
