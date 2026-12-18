"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Users, ShieldCheck, Cpu, ArrowRight, Building2, Mail
} from "lucide-react";

const team = [
  {
    name: "Rajendra N Gupta",
    role: "Founder & Captain",
    bio: "Leads product vision, architecture, and R2R's Truth-Only policy.",
    focus: "Platform strategy · AI safety · Edge deployment",
  },
  {
    name: "R2R AI Core",
    role: "AI Automation Engine",
    bio: "Handles 90% of drafting, triage, scoring, and blueprint generation.",
    focus: "Qwen3-8B LoRA · Cloudflare Edge · D1",
  },
  {
    name: "Human Approval Layer",
    role: "Quality & Control",
    bio: "Reviews critical actions—refunds, high-value proposals, campaign sends.",
    focus: "10% human-in-the-loop · Audit trails",
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">TEAM</span></Link>
        <Link href="/about" className="text-sm text-zinc-400 hover:text-white">About R2R</Link>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-12 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-6">
          <Users size={14} className="text-blue-400"/> People &amp; AI behind R2R
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-5xl font-bold tracking-tight">
          Small team. <span className="text-blue-400">Large leverage.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-5 max-w-2xl mx-auto text-base">
          R2R is built by a lean human team and a powerful AI core—90% automation, 10% human approval, 100% truth-only.
        </motion.p>
      </section>

      {/* Team Grid */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-3 gap-5">
        {team.map((member, i) => (
          <motion.div key={member.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
            className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
              {member.role.includes("AI") ? <Cpu size={20} className="text-blue-400"/> : <Users size={20} className="text-blue-400"/>}
            </div>
            <h3 className="font-semibold text-lg">{member.name}</h3>
            <p className="text-xs text-blue-400 font-medium mt-0.5">{member.role}</p>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed flex-1">{member.bio}</p>
            <p className="text-[11px] text-zinc-500 mt-4">{member.focus}</p>
          </motion.div>
        ))}
      </section>

      {/* Operating Model */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <ShieldCheck size={20} className="text-blue-400"/> How we operate
          </h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
              <b>90% AI</b>
              <p className="text-zinc-400 mt-1">Automation handles drafting, triage, scoring, and blueprint generation.</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
              <b>10% Human</b>
              <p className="text-zinc-400 mt-1">Critical actions are routed to an approval queue before execution.</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
              <b>100% Truth</b>
              <p className="text-zinc-400 mt-1">No founder data, no revenue figures, no guesswork—ever.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-24 text-center">
        <div className="bg-blue-600/10 border border-blue-500/30 rounded-2xl p-10">
          <Building2 className="mx-auto text-blue-400 mb-3" size={28}/>
          <h2 className="text-2xl font-bold">Work with R2R</h2>
          <p className="text-zinc-400 mt-2 text-sm max-w-xl mx-auto">
            For partnerships, enterprise deployments, or press inquiries, reach out directly.
          </p>
          <a href="mailto:hello@reel.top"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3 rounded-xl">
            <Mail size={16}/> Contact us <ArrowRight size={15}/>
          </a>
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0)
      </footer>
    </main>
  );
}
