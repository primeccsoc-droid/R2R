"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Layers, ShieldCheck, ArrowRight } from "lucide-react";

export default function Home() {
  const features = [
    { icon: Sparkles, title: "Ask Truth", desc: "SaaS Core + Business Model — no founder data, no guesswork.", href: "/ask" },
    { icon: Terminal, title: "R2R Builder", desc: "Idea → Business Model + Tech Stack + DB Schema + Deploy Plan.", href: "/builder" },
    { icon: Layers, title: "Core Stack", desc: "Multi-tenancy, billing, auth, queues — truth-only references.", href: "/stack" },
  ];

  return (
    <main className="min-h-screen">
      <nav className="glass border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div className="font-bold text-lg">R2R <span className="text-blue-400 text-xs">EDGE</span></div>
        <div className="flex items-center gap-4 text-sm text-zinc-300">
          <Link href="/ask" className="hover:text-blue-400">Ask</Link>
          <Link href="/builder" className="hover:text-blue-400">Builder</Link>
          <Link href="/pricing" className="hover:text-blue-400">Pricing</Link>
          <Link href="/login" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-lg font-medium">Get Started</Link>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full glass text-blue-300 mb-6">
          <ShieldCheck size={14}/> Truth-Only · No Founder Data · Private Edge
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
          Enterprise SaaS Truth,<br/><span className="text-blue-400">without the noise.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-5 max-w-2xl mx-auto text-sm md:text-base">
          Ask R2R for Business Model, SaaS Core, and Tech Stack — verified, source-backed, and private by design.
        </motion.p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 glow-blue">
            Start Asking <ArrowRight size={16}/>
          </Link>
          <Link href="/pricing" className="glass px-6 py-3 rounded-xl text-sm text-zinc-200 hover:border-blue-500/40">View Pricing</Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-5">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div key={f.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08*i }}
              className="glass rounded-2xl p-6 hover:border-blue-500/40 transition">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mb-4">
                <Icon size={18} className="text-blue-400"/>
              </div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-zinc-400 mb-4">{f.desc}</p>
              <Link href={f.href} className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
                Explore <ArrowRight size={14}/>
              </Link>
            </motion.div>
          );
        })}
      </section>

      <footer className="border-t border-zinc-800 py-8 text-center text-xs text-zinc-500">
        reel.top · Private Beta · Built on Qwen3-8B (Apache 2.0) · Truth Only
      </footer>
    </main>
  );
}
