"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles, Terminal, Layers, ShieldCheck, ArrowRight, ChevronDown,
  Database, CreditCard, Lock, Activity, Cpu, Globe, Users, Building2,
  BookOpen, Code2, HelpCircle
} from "lucide-react";

const navItems = [
  {
    label: "Products",
    items: [
      { title: "Ask Truth", desc: "Verified SaaS answers", href: "/ask", icon: Sparkles },
      { title: "R2R Builder", desc: "Idea to architecture", href: "/builder", icon: Terminal },
      { title: "Core Stack", desc: "Production references", href: "/stack", icon: Layers },
      { title: "Dashboard", desc: "Private workspaces", href: "/dashboard", icon: Database },
    ],
  },
  {
    label: "Use Cases",
    items: [
      { title: "For SaaS Founders", desc: "Validate models fast", href: "/ask", icon: Users },
      { title: "For Engineering Teams", desc: "Architecture blueprints", href: "/builder", icon: Code2 },
      { title: "For Product Managers", desc: "Stack & pricing clarity", href: "/stack", icon: Layers },
      { title: "For Enterprise Architects", desc: "Compliance & scale", href: "/pricing", icon: Building2 },
    ],
  },
  {
    label: "Solutions",
    items: [
      { title: "Multi-tenancy", desc: "DB isolation patterns", href: "/stack", icon: Database },
      { title: "Billing & Pricing", desc: "Stripe/Razorpay", href: "/stack", icon: CreditCard },
      { title: "Auth & Security", desc: "SSO, RBAC, audit", href: "/stack", icon: Lock },
      { title: "Observability", desc: "Metrics & traces", href: "/stack", icon: Activity },
    ],
  },
  {
    label: "Resources",
    items: [
      { title: "Documentation", desc: "Guides & API", href: "/ask", icon: BookOpen },
      { title: "API Reference", desc: "Endpoints & SDK", href: "/ask", icon: Code2 },
      { title: "FAQs", desc: "Common questions", href: "/pricing", icon: HelpCircle },
      { title: "Blog", desc: "Insights & updates", href: "/", icon: Globe },
    ],
  },
];

const features = [
  { icon: Sparkles, title: "Truth-Only Intelligence", desc: "Verified business models and core stacks. No founder data, no speculation." },
  { icon: Terminal, title: "AI Builder", desc: "Turn ideas into structured blueprints: model, stack, schema, and deploy plan." },
  { icon: ShieldCheck, title: "Private by Design", desc: "Isolated workspaces, encrypted secrets, and export-ready data." },
  { icon: Cpu, title: "Edge-Native", desc: "Built on Cloudflare Workers and D1 for low-latency global delivery." },
];

const integrations = ["Cloudflare", "Hugging Face", "Stripe", "Razorpay", "Supabase", "Vercel"];

const faqs = [
  { q: "What makes R2R different from a chatbot?", a: "R2R is a structured SaaS intelligence platform. Every answer includes business model, core stack, and source-backed confidence—never founder or revenue data." },
  { q: "Can I use R2R for client projects?", a: "Yes. Private workspaces support up to 5 isolated projects per account, each with its own architecture and deployment plan." },
  { q: "Is my data private?", a: "All projects are isolated by default, deployed on Cloudflare Edge with encrypted secrets. You can export your data anytime." },
];

export default function Home() {
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            R2R <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">EDGE</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 text-sm text-zinc-300">
            {navItems.map((nav) => (
              <div key={nav.label} className="relative"
                onMouseEnter={() => setOpenNav(nav.label)}
                onMouseLeave={() => setOpenNav(null)}>
                <button className="px-3 py-2 rounded-lg hover:bg-zinc-900 flex items-center gap-1">
                  {nav.label} <ChevronDown size={14}/>
                </button>
                {openNav === nav.label && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-zinc-900 border border-zinc-800 rounded-2xl p-3 shadow-xl">
                    {nav.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link key={item.title} href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-zinc-800/60">
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                            <Icon size={15} className="text-blue-400"/>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{item.title}</p>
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

      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-6">
          <ShieldCheck size={14} className="text-blue-400"/> Truth-Only · Verified SaaS Intelligence
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto leading-tight">
          Enterprise SaaS Intelligence,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">without the noise.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-2xl mx-auto text-base md:text-lg">
          R2R delivers verified business models, core architecture, and tech stack references—private by design and built for builders.
        </motion.p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/ask" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20">
            Start Exploring <ArrowRight size={18}/>
          </Link>
          <Link href="/builder" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-medium px-8 py-3.5 rounded-xl">
            Try Builder
          </Link>
        </div>
        <p className="text-xs text-zinc-500 mt-6">14,030 verified examples · No founder data · Private by default</p>
      </section>

      {/* Integrations */}
      <section className="max-w-6xl mx-auto px-6 pb-12 text-center">
        <p className="text-xs uppercase tracking-wider text-zinc-500 mb-4">Built for modern SaaS stacks</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {integrations.map((name) => (
            <span key={name} className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400">
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-blue-400"/>
              </div>
              <h3 className="font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          );
        })}
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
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

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-10">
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
              <li><Link href="/dashboard">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Resources</p>
            <ul className="space-y-1.5 text-zinc-500 text-xs">
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/login">Sign in</Link></li>
              <li><Link href="/ask">Documentation</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Legal</p>
            <ul className="space-y-1.5 text-zinc-500 text-xs">
              <li>Privacy Notice</li>
              <li>Terms of Service</li>
              <li>Security</li>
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
