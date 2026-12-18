"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck, Sparkles, Terminal, Layers, Cpu, Globe, Users, Building2,
  ArrowRight, ChevronDown, LifeBuoy, Headphones, MessageSquare, TrendingUp,
  Megaphone, CheckCircle2, Plug, BookOpen, Info, Shield, Mail
} from "lucide-react";

const nav = [
  {
    label: "Products",
    items: [
      { name: "Ask Truth", href: "/ask", icon: Sparkles, desc: "Verified SaaS intelligence" },
      { name: "R2R Builder", href: "/builder", icon: Terminal, desc: "Idea to architecture" },
      { name: "Core Stack", href: "/stack", icon: Layers, desc: "Production references" },
      { name: "ServiceDesk", href: "/service", icon: LifeBuoy, desc: "IT service management" },
      { name: "SupportHub", href: "/support", icon: Headphones, desc: "Omnichannel support" },
      { name: "Converse", href: "/converse", icon: MessageSquare, desc: "AI + human messaging" },
      { name: "SalesFlow", href: "/sales", icon: TrendingUp, desc: "AI lead scoring CRM" },
      { name: "Campaigns", href: "/campaigns", icon: Megaphone, desc: "Marketing automation" },
      { name: "Approvals", href: "/approvals", icon: CheckCircle2, desc: "10% human approval queue" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { name: "Integrations", href: "/integrations", icon: Plug, desc: "Connect your stack" },
      { name: "Enterprise", href: "/enterprise", icon: Building2, desc: "SSO, SLA, dedicated endpoints" },
      { name: "Dashboard", href: "/dashboard", icon: Layers, desc: "5 isolated projects" },
    ],
  },
  {
    label: "Resources",
    items: [
      { name: "Documentation", href: "/resources", icon: BookOpen, desc: "Guides & API reference" },
      { name: "About", href: "/about", icon: Info, desc: "Vision & mission" },
      { name: "Team", href: "/team", icon: Users, desc: "People & AI core" },
      { name: "Pricing", href: "/pricing", icon: Shield, desc: "5 tiers from ₹199" },
    ],
  },
];

const pillars = [
  { icon: ShieldCheck, title: "Truth-Only Intelligence", desc: "Source-backed answers. No founder data, no speculation." },
  { icon: Cpu, title: "90% AI + 10% Human", desc: "AI automates the heavy lifting. Humans approve what matters." },
  { icon: Globe, title: "Edge-Native & Private", desc: "Cloudflare Edge deployment. Fast, private, global." },
  { icon: Sparkles, title: "Build Fast, Build Right", desc: "From idea to architecture in minutes." },
];

export default function Home() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navigation — Cloudflare-style clean */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg tracking-tight">
            R2R <span className="text-blue-400 text-xs font-medium">EDGE</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 text-sm text-zinc-300">
            {nav.map((group) => (
              <div key={group.label} className="relative"
                onMouseEnter={() => setOpen(group.label)}
                onMouseLeave={() => setOpen(null)}>
                <button className="px-3 py-2 rounded-lg hover:bg-zinc-900 flex items-center gap-1">
                  {group.label} <ChevronDown size={14}/>
                </button>
                {open === group.label && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-zinc-900 border border-zinc-800 rounded-2xl p-3 shadow-xl">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link key={item.name} href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-zinc-800/60">
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                            <Icon size={15} className="text-blue-400"/>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-zinc-500">{item.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <Link href="/pricing" className="px-3 py-2 rounded-lg hover:bg-zinc-900">Pricing</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-zinc-400 hover:text-white">Sign in</Link>
            <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-1.5">
              Start Free <ArrowRight size={15}/>
            </Link>
          </div>
        </div>
      </header>

      {/* Vision Hero — big and simple */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-8">
          <ShieldCheck size={14} className="text-blue-400"/> Truth-Only · Verified SaaS Intelligence
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
          Enterprise SaaS Intelligence,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            for every business.
          </span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-2xl mx-auto text-base md:text-lg">
          R2R delivers verified business models, core architecture, and AI automation—private by design, built for builders.
        </motion.p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20">
            Start Exploring <ArrowRight size={18}/>
          </Link>
          <Link href="/builder" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-medium px-8 py-3.5 rounded-xl">
            Try Builder
          </Link>
        </div>
      </section>

      {/* 90/10 Highlight */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="bg-blue-600/10 border border-blue-500/30 rounded-3xl p-10 text-center">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-3">Operating Model</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            90% <span className="text-blue-400">AI</span> + 10% <span className="text-emerald-400">Human Approval</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            AI drafts, triages, scores, and generates architecture. A human approves the final 10%—keeping quality and trust intact.
          </p>
        </div>
      </section>

      {/* Pillars */}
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

      {/* Footer with full link map */}
      <footer className="border-t border-zinc-800/80 py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="font-bold mb-2">R2R <span className="text-blue-400 text-xs">EDGE</span></div>
            <p className="text-zinc-500 text-xs leading-relaxed">Verified SaaS intelligence for builders and enterprises.</p>
          </div>
          <div>
            <p className="font-medium mb-2">Products</p>
            <ul className="space-y-1.5 text-zinc-500 text-xs">
              <li><Link href="/ask">Ask Truth</Link></li>
              <li><Link href="/builder">Builder</Link></li>
              <li><Link href="/stack">Core Stack</Link></li>
              <li><Link href="/service">ServiceDesk</Link></li>
              <li><Link href="/support">SupportHub</Link></li>
              <li><Link href="/converse">Converse</Link></li>
              <li><Link href="/sales">SalesFlow</Link></li>
              <li><Link href="/campaigns">Campaigns</Link></li>
              <li><Link href="/approvals">Approvals</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Solutions</p>
            <ul className="space-y-1.5 text-zinc-500 text-xs">
              <li><Link href="/dashboard">Dashboard</Link></li>
              <li><Link href="/integrations">Integrations</Link></li>
              <li><Link href="/enterprise">Enterprise</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Company</p>
            <ul className="space-y-1.5 text-zinc-500 text-xs">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/team">Team</Link></li>
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/login">Sign in</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 pt-8 mt-8 border-t border-zinc-800/80 text-xs text-zinc-500 text-center">
          © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only
        </div>
      </footer>
    </main>
  );
}
