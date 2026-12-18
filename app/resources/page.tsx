"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookOpen, Code2, HelpCircle, FileText, ArrowRight, Search,
  Terminal, ShieldCheck
} from "lucide-react";

const sections = [
  {
    icon: BookOpen,
    title: "Documentation",
    desc: "Step-by-step guides for Ask, Builder, Stack, and Approvals.",
    items: ["Getting Started", "Ask Truth Guide", "Builder Blueprints", "Human Approval Flow"],
  },
  {
    icon: Code2,
    title: "API Reference",
    desc: "Endpoints for integrations, webhooks, and custom workflows.",
    items: ["POST /api/ask", "POST /api/approvals", "GET /api/saas", "Webhook Events"],
  },
  {
    icon: FileText,
    title: "Guides & Playbooks",
    desc: "Architecture playbooks for common SaaS patterns.",
    items: ["Multi-tenancy Patterns", "Billing with Stripe/Razorpay", "Auth & SSO", "Observability Stack"],
  },
];

const faqs = [
  {
    q: "What is R2R?",
    a: "R2R is a Truth-Only SaaS intelligence platform. It provides verified business models, core architecture, and tech stack references—without founder or revenue data.",
  },
  {
    q: "How does the 90% AI + 10% Human Approval model work?",
    a: "AI automates drafting, triage, scoring, and architecture generation. Critical actions are routed to a human approval queue before execution.",
  },
  {
    q: "Can I use R2R for client projects?",
    a: "Yes. Private workspaces support up to 5 isolated projects per account, each with its own schema and deployment plan.",
  },
  {
    q: "Is my data private?",
    a: "Yes. All projects are isolated by default and deployed on Cloudflare Edge with encrypted secrets. Data can be exported anytime.",
  },
];

export default function ResourcesPage() {
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filtered = sections.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.items.some((i) => i.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">RESOURCES</span></Link>
        <Link href="/ask" className="text-sm text-zinc-400 hover:text-white">Back to Ask</Link>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight">
          Resources &amp; <span className="text-blue-400">Documentation.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          Everything you need to build, integrate, and scale with R2R.
        </p>

        <div className="mt-6 max-w-md mx-auto flex items-center bg-zinc-900 border border-zinc-800 rounded-xl px-3">
          <Search size={15} className="text-zinc-500"/>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs, APIs, or guides..."
            className="w-full bg-transparent px-3 py-2.5 text-sm focus:outline-none"
          />
        </div>
      </section>

      {/* Resource Sections */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-3 gap-5">
        {filtered.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-blue-400"/>
              </div>
              <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
              <p className="text-sm text-zinc-400 mb-4">{s.desc}</p>
              <ul className="space-y-2 text-sm text-zinc-300">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center justify-between hover:text-blue-400 cursor-pointer">
                    <span className="flex items-center gap-2">
                      <Terminal size={13} className="text-zinc-500"/> {item}
                    </span>
                    <ArrowRight size={13} className="text-zinc-600"/>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <HelpCircle className="text-blue-400" size={22}/> Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-zinc-900/60 border border-zinc-800 rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full text-left px-5 py-4 flex items-center justify-between text-sm font-medium hover:bg-zinc-800/40">
                {f.q}
                <ArrowRight size={15} className={`text-zinc-500 transition-transform ${openFaq === i ? "rotate-90" : ""}`}/>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-zinc-400 border-t border-zinc-800/80 pt-3">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only
      </footer>
    </main>
  );
}
