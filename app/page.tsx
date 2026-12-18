"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Layers, ShieldCheck, ArrowRight } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Sparkles,
      title: "Ask Truth",
      desc: "Instant, source-backed answers for SaaS architecture and business models. No guesswork.",
      href: "/ask",
    },
    {
      icon: Terminal,
      title: "R2R Builder",
      desc: "Transform your idea into a structured business model, tech stack, and database schema.",
      href: "/builder",
    },
    {
      icon: Layers,
      title: "Core Stack",
      desc: "Production-ready references for multi-tenancy, billing, authentication, and queues.",
      href: "/stack",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            R2R <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">EDGE</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <Link href="/ask" className="hover:text-white transition-colors">Ask</Link>
            <Link href="/builder" className="hover:text-white transition-colors">Builder</Link>
            <Link href="/stack" className="hover:text-white transition-colors">Stack</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-zinc-400 hover:text-white transition-colors">Sign in</Link>
            <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-zinc-950 to-zinc-950" />
        
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-8">
          <ShieldCheck size={14} className="text-blue-400"/> Truth-Only · Verified SaaS Intelligence
        </motion.div>
        
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl leading-tight">
          Enterprise SaaS Intelligence,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">without the noise.</span>
        </motion.h1>
        
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-2xl text-base md:text-lg leading-relaxed">
          R2R provides verified business models, core architecture, and tech stack references—private by design and built for builders.
        </motion.p>
        
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20">
            Start Exploring <ArrowRight size={18}/>
          </Link>
          <Link href="/pricing" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-medium px-8 py-3.5 rounded-xl transition-colors">
            View Pricing
          </Link>
        </motion.div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-24 w-full">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}
                className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-8 hover:border-blue-500/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={22} className="text-blue-400"/>
                </div>
                <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">{f.desc}</p>
                <Link href={f.href} className="text-sm font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1.5">
                  Explore feature <ArrowRight size={14}/>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only Architecture
      </footer>
    </main>
  );
}
