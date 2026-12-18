"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck, Sparkles, Terminal, Layers, Cpu, Globe, Users, Building2,
  ArrowRight, CheckCircle2, LifeBuoy, Headphones, MessageSquare, TrendingUp,
  Megaphone, Plug, Lock, Zap
} from "lucide-react";

const suite = [
  { href: "/ask", icon: Sparkles, title: "Ask Truth", desc: "Verified SaaS architecture answers." },
  { href: "/builder", icon: Terminal, title: "R2R Builder", desc: "Idea → Business Model + Stack + Schema." },
  { href: "/stack", icon: Layers, title: "Core Stack", desc: "Production references for multi-tenancy, billing, auth." },
  { href: "/service", icon: LifeBuoy, title: "ServiceDesk", desc: "IT service management with AI triage." },
  { href: "/support", icon: Headphones, title: "SupportHub", desc: "Omnichannel support with AI drafts." },
  { href: "/converse", icon: MessageSquare, title: "Converse", desc: "AI + human handoff messaging." },
  { href: "/sales", icon: TrendingUp, title: "SalesFlow", desc: "AI lead scoring and pipeline." },
  { href: "/campaigns", icon: Megaphone, title: "Campaigns", desc: "Marketing automation with approval." },
  { href: "/approvals", icon: CheckCircle2, title: "Approvals", desc: "The 10% human approval queue." },
];

const segments = [
  { title: "Solo Founders / Startups", desc: "No large team, limited architecture expertise → AI Builder + Truth-Only Ask deliver a full blueprint." },
  { title: "Small Businesses (SMEs)", desc: "Enterprise SaaS is expensive and complex → Start at ₹199/month with 90% AI automation." },
  { title: "Industries", desc: "Manual processes, no dedicated IT team → ServiceDesk, SupportHub, SalesFlow, Campaigns." },
  { title: "Global Enterprises", desc: "Compliance, SSO, scale → Dedicated endpoints, SLA, audit logs, SSO." },
];

const integrations = ["Cloudflare", "Hugging Face", "Stripe", "Razorpay", "Supabase", "Vercel"];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Hero */}
      <section className="container-x pt-24 pb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-8">
          <ShieldCheck size={14} className="text-blue-400"/> Truth-Only · Verified SaaS Intelligence
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight max-w-4xl mx-auto">
          Enterprise SaaS Intelligence,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            for every business.
          </span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-2xl mx-auto text-base md:text-lg">
          From solo founders to global enterprises—R2R delivers verified architecture, AI automation, and human-approved control.
        </motion.p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/ask" className="btn-primary flex items-center gap-2">
            Start Exploring <ArrowRight size={18}/>
          </Link>
          <Link href="/enterprise" className="btn-ghost">
            Enterprise Solutions
          </Link>
        </div>
      </section>

      {/* 90% AI + 10% Human */}
      <section className="container-x pb-20">
        <div className="surface p-10 text-center">
          <p className="text-xs uppercase tracking-wider text-blue-400 mb-3">Operating Model</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            90% <span className="text-blue-400">AI</span> + 10% <span className="text-emerald-400">Human Approval</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            AI drafts, triages, scores, and generates architecture. A human approves the final 10%—keeping quality and trust intact.
          </p>
        </div>
      </section>

      {/* Product Suite */}
      <section className="container-x pb-20">
        <h2 className="text-2xl font-bold mb-6 text-center">One platform. Every SaaS operation.</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {suite.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={p.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                <Link href={p.href} className="surface block p-6 hover:border-blue-500/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                    <Icon size={18} className="text-blue-400"/>
                  </div>
                  <h3 className="font-semibold text-base mb-1">{p.title}</h3>
                  <p className="text-sm text-zinc-400">{p.desc}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Who it's for */}
      <section className="container-x pb-20">
        <h2 className="text-2xl font-bold mb-6 text-center">Built for every stage of business</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {segments.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
              className="surface p-6">
              <h3 className="font-semibold text-base mb-2">{s.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Integrations */}
      <section className="container-x pb-20 text-center">
        <p className="text-xs uppercase tracking-wider text-zinc-500 mb-4">Built for modern SaaS stacks</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {integrations.map((name) => (
            <span key={name} className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400">
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Trust bar */}
      <section className="container-x pb-20 grid md:grid-cols-3 gap-4 text-sm">
        <div className="surface p-5 flex items-start gap-3">
          <ShieldCheck className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Truth-Only</b><br/><span className="text-zinc-400">No founder, revenue, or funding data—ever.</span></div>
        </div>
        <div className="surface p-5 flex items-start gap-3">
          <Lock className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Private by design</b><br/><span className="text-zinc-400">Isolated workspaces, encrypted secrets, export-ready.</span></div>
        </div>
        <div className="surface p-5 flex items-start gap-3">
          <Zap className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Edge-native</b><br/><span className="text-zinc-400">Cloudflare Workers, D1, and R2 for low latency.</span></div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-x pb-24 text-center">
        <div className="surface p-10">
          <Building2 className="mx-auto text-blue-400 mb-3" size={28}/>
          <h2 className="text-2xl md:text-3xl font-bold">Ready to build with R2R?</h2>
          <p className="text-zinc-400 mt-3 text-sm max-w-xl mx-auto">
            Start free, scale with confidence, and keep a human in the loop where it matters.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/ask" className="btn-primary flex items-center gap-2">
              Start Free <ArrowRight size={16}/>
            </Link>
            <Link href="/pricing" className="btn-ghost">View Pricing</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
