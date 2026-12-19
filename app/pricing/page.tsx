"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Shield, Zap, FileText, HelpCircle, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "₹199",
    period: "/month",
    billing: "billed annually",
    desc: "For individual builders validating SaaS concepts.",
    features: [
      "10 verified queries per day",
      "Business Model + Core Stack insights",
      "Source-backed answers",
      "No founder or revenue data",
      "Community support",
    ],
    cta: "Start Starter",
    highlight: false,
  },
  {
    name: "Growth",
    price: "₹499",
    period: "/month",
    billing: "billed annually",
    desc: "For teams architecting and shipping production SaaS.",
    features: [
      "50 queries per day",
      "R2R Builder (Idea → Stack + Schema)",
      "Private Projects (up to 3 slots)",
      "Export JSON / PDF",
      "Email support",
    ],
    cta: "Upgrade to Growth",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "/month",
    billing: "billed annually",
    desc: "For scaling teams needing deeper automation.",
    features: [
      "100 queries per day",
      "Everything in Growth plus:",
      "Private Projects (5 slots)",
      "Priority processing",
      "Audit logs",
      "Priority email support",
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    name: "Business",
    price: "₹2,999",
    period: "/month",
    billing: "billed annually",
    desc: "For organizations needing compliance and control.",
    features: [
      "Unlimited queries",
      "Everything in Pro plus:",
      "SSO / SAML",
      "Custom data ingestion",
      "Dedicated onboarding",
      "SLA-backed support",
    ],
    cta: "Upgrade to Business",
    highlight: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    billing: "",
    desc: "For enterprises requiring private deployment and dedicated models.",
    features: [
      "Dedicated HF Endpoint",
      "Private Cloudflare deployment",
      "Custom truth-only dataset",
      "Audit logs + SSO + SCIM",
      "Dedicated support manager",
      "99.9% uptime SLA",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const faqs = [
  {
    q: "What is a verified query?",
    a: "A query answered directly from R2R's truth-only dataset or your private workspace—never from founder, revenue, or funding data.",
  },
  {
    q: "How does the 30-day Zero Plan demo work?",
    a: "Every new user gets a 30-day free demo with no credit card required. You can explore Ask, Builder, and Core Stack before choosing a paid plan.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. All projects are isolated, private by default, and deployed on Cloudflare Edge with encrypted secrets.",
  },
  {
    q: "Can I export my blueprints?",
    a: "Yes. Growth and above plans support JSON and PDF export of all generated blueprints.",
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  async function handleAction(plan: string) {
    if (plan === "Starter" || plan === "Zero") {
      window.location.href = "/ask";
      return;
    }
    const res = await fetch("/api/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const data = await res.json();
    alert(data.message || "Payment gateway integration pending.");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Hero */}
      <section className="container-x pt-20 pb-10 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight">
          Simple, transparent <span className="text-blue-400">pricing.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-4 text-base max-w-2xl mx-auto">
          Start free for 30 days. Upgrade only when you're ready. No hidden fees, no founder data.
        </p>
      </section>

      {/* ZERO PLAN HERO (30-Day Demo) */}
      <section className="container-x pb-12">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          className="surface border-2 border-blue-500/50 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 mb-3">
              <Sparkles size={13}/> 30-Day Free Demo
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Zero Plan — <span className="text-emerald-400">₹0</span>
            </h2>
            <p className="text-zinc-400 mt-2 max-w-xl text-sm md:text-base">
              Full access to Ask Truth, Builder preview, and Core Stack for 30 days. No credit card. No commitment.
            </p>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm text-zinc-300">
              {[
                "30 days full demo access",
                "Ask Truth (up to 5 queries/day)",
                "Builder preview + Core Stack",
                "No credit card required",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check size={15} className="text-blue-400"/> {f}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/ask"
            className="btn-primary flex items-center gap-2 text-base shrink-0">
            Start 30-Day Demo <ArrowRight size={16}/>
          </Link>
        </motion.div>
      </section>

      {/* 5 Paid Tiers */}
      <section className="container-x pb-16 grid md:grid-cols-5 gap-5">
        {plans.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
            className={`rounded-2xl p-6 flex flex-col ${p.highlight ? "bg-zinc-900 border-2 border-blue-500/50 shadow-lg shadow-blue-500/10" : "bg-zinc-900/50 border border-zinc-800"}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-base">{p.name}</h3>
              {p.highlight && <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-500 text-white font-bold uppercase tracking-wider">Popular</span>}
            </div>
            <div className="mb-1">
              <span className="text-3xl font-bold">{p.price}</span>
              <span className="text-zinc-400 text-xs">{p.period}</span>
            </div>
            {p.billing && <p className="text-[11px] text-zinc-500 mb-3">{p.billing}</p>}
            <p className="text-xs text-zinc-400 mb-5">{p.desc}</p>
            <ul className="space-y-2 text-xs text-zinc-300 flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check size={13} className="text-blue-400 mt-0.5 shrink-0"/> {f}
                </li>
              ))}
            </ul>
            <button onClick={() => handleAction(p.name)}
              className={`mt-6 w-full py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-colors
                ${p.highlight ? "bg-blue-600 hover:bg-blue-500 text-white" : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100"}`}>
              {p.cta} <ArrowRight size={13}/>
            </button>
          </motion.div>
        ))}
      </section>

      {/* Value Props */}
      <section className="container-x pb-12 grid md:grid-cols-3 gap-4 text-sm">
        <div className="surface p-5 flex items-start gap-3">
          <Shield className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Truth-Only</b><br/><span className="text-zinc-400">No founder, revenue, or funding data—ever.</span></div>
        </div>
        <div className="surface p-5 flex items-start gap-3">
          <Zap className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Edge-Powered</b><br/><span className="text-zinc-400">Deployed on Cloudflare Workers, private by design.</span></div>
        </div>
        <div className="surface p-5 flex items-start gap-3">
          <FileText className="text-blue-400 mt-0.5" size={18}/>
          <div><b>Export &amp; Cancel</b><br/><span className="text-zinc-400">Export your blueprints anytime. No lock-in.</span></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-24">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <HelpCircle className="text-blue-400" size={22}/> Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="surface overflow-hidden">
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
    </main>
  );
}

