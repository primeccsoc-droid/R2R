"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck, Sparkles, Terminal, Layers, Cpu, Users, Globe,
  ArrowRight, CheckCircle2
} from "lucide-react";

const vision = "To make enterprise-grade SaaS intelligence and AI automation accessible to every business—from a solo founder in a small town to a global enterprise.";

const pillars = [
  { icon: ShieldCheck, title: "Truth-Only Intelligence", desc: "Verified answers with source and confidence. No founder drama, no guesswork." },
  { icon: Cpu, title: "90% AI + 10% Human", desc: "AI automates the heavy lifting. Humans approve what matters most." },
  { icon: Globe, title: "Edge-Native & Private", desc: "Deployed on Cloudflare Edge for speed, privacy, and global scale." },
  { icon: Sparkles, title: "Build Fast, Build Right", desc: "From idea to architecture in minutes—engineered for every business." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg">R2R <span className="text-blue-400 text-xs">EDGE</span></Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
            <Link href="/ask" className="hover:text-white">Ask</Link>
            <Link href="/builder" className="hover:text-white">Builder</Link>
            <Link href="/stack" className="hover:text-white">Stack</Link>
            <Link href="/pricing" className="hover:text-white">Pricing</Link>
            <Link href="/about" className="hover:text-white">About</Link>
          </div>
          <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg">
            Start Free
          </Link>
        </div>
      </header>

      {/* Vision Hero — BIG */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-8">
          <ShieldCheck size={14} className="text-blue-400"/> Our Vision
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight max-w-4xl mx-auto">
          Enterprise-grade SaaS intelligence,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            for every business.
          </span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-300 mt-8 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
          {vision}
        </motion.p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20">
            Start Exploring <ArrowRight size={18}/>
          </Link>
          <Link href="/about" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-medium px-8 py-3.5 rounded-xl">
            Read our Mission
          </Link>
        </div>
      </section>

      {/* 90% AI + 10% Human — Big Highlight */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="bg-blue-600/10 border border-blue-500/30 rounded-3xl p-10 text-center">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-3">The R2R Operating Model</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            90% <span className="text-blue-400">AI</span> + 10% <span className="text-emerald-400">Human Approval</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            AI handles drafting, triage, scoring, and architecture. A human always approves the final 10%—keeping quality, safety, and trust intact.
          </p>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div key={p.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-blue-400"/>
              </div>
              <h3 className="font-semibold text-base mb-2">{p.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only
      </footer>
    </main>
  );
}
