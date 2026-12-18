"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck, Lock, Server, Users, FileCheck, Globe, Cpu,
  ArrowRight, CheckCircle2, Building2, KeyRound, Activity
} from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    desc: "SOC 2-aligned controls, encryption at rest and in transit, and audit-ready logging.",
  },
  {
    icon: Lock,
    title: "SSO & SCIM",
    desc: "SAML/OIDC single sign-on with automated user provisioning via SCIM.",
  },
  {
    icon: Server,
    title: "Dedicated Endpoints",
    desc: "Private Hugging Face inference endpoints and isolated Cloudflare Workers per tenant.",
  },
  {
    icon: FileCheck,
    title: "Audit Logs & RBAC",
    desc: "Role-based access, immutable audit trails, and exportable compliance reports.",
  },
];

const capabilities = [
  "Dedicated model endpoint (Qwen3-8B + R2R LoRA)",
  "Private Cloudflare deployment (Workers, D1, R2)",
  "Custom truth-only dataset ingestion",
  "99.9% uptime SLA with priority support",
  "SSO (SAML/OIDC) + SCIM provisioning",
  "Audit logs, RBAC, and data residency options",
];

export default function EnterprisePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">ENTERPRISE</span></Link>
        <Link href="/pricing" className="text-sm text-zinc-400 hover:text-white">View Pricing</Link>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 mb-6">
          <Building2 size={14} className="text-blue-400"/> Enterprise-grade SaaS Intelligence
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="text-4xl md:text-6xl font-bold tracking-tight">
          Built for <span className="text-blue-400">scale, security, and control.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-zinc-400 mt-6 max-w-2xl mx-auto text-base md:text-lg">
          Deploy R2R privately on your cloud or ours—with dedicated endpoints, SSO, audit logs, and compliance-ready controls.
        </motion.p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="mailto:sales@reel.top" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20">
            Contact Sales <ArrowRight size={18}/>
          </a>
          <Link href="/pricing" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-medium px-8 py-3.5 rounded-xl">
            Compare Plans
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-5">
        {pillars.map((p, i) => {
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

      {/* Capabilities */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <KeyRound size={20} className="text-blue-400"/> Enterprise Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {capabilities.map((c) => (
              <div key={c} className="flex items-start gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={16} className="text-blue-400 mt-0.5 shrink-0"/> {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-3 gap-4 text-sm">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
          <Activity className="text-blue-400 mt-0.5" size={18}/>
          <div><b>99.9% SLA</b><br/><span className="text-zinc-400">Uptime guarantee with priority support.</span></div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
          <Globe className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Global Edge</b><br/><span className="text-zinc-400">Cloudflare network with data residency options.</span></div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
          <Cpu className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Dedicated AI</b><br/><span className="text-zinc-400">Private Qwen3-8B endpoint with R2R LoRA.</span></div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="max-w-5xl mx-auto px-6 pb-24 text-center">
        <div className="bg-blue-600/10 border border-blue-500/30 rounded-2xl p-10">
          <h2 className="text-2xl md:text-3xl font-bold">Ready to deploy privately?</h2>
          <p className="text-zinc-400 mt-3 text-sm max-w-xl mx-auto">
            Talk to our team about dedicated endpoints, compliance, and custom truth-only datasets.
          </p>
          <a href="mailto:sales@reel.top"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3 rounded-xl">
            Contact Enterprise Sales <ArrowRight size={16}/>
          </a>
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} R2R · reel.top · Built on Qwen3-8B (Apache 2.0)
      </footer>
    </main>
  );
}
