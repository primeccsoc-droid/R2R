"use client";
import { motion } from "framer-motion";
import { Check, Zap, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/month",
    desc: "Start asking SaaS truth — no card needed.",
    features: ["10 Ask / Day", "Business Model + SaaS Core", "Source-backed answers", "No founder/revenue data"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹1,599",
    period: "/month",
    desc: "For builders and entrepreneurs shipping faster.",
    features: ["100 Ask / Day", "R2R Builder (Idea → Stack + Schema)", "Private Projects (5 slots)", "Export JSON / PDF", "Priority Edge responses"],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For teams needing private deployment & compliance.",
    features: ["Unlimited Ask", "Dedicated HF Endpoint", "Private Cloudflare deployment", "Audit logs + SSO", "Custom data (Truth-only)"],
    cta: "Talk to us",
    highlight: false,
  },
];

export default function PricingPage() {
  async function checkout(plan: string) {
    if (plan === "Free") {
      window.location.href = "/ask";
      return;
    }
    const res = await fetch("/api/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const data = await res.json();
    alert(data.message || "Razorpay placeholder");
  }

  return (
    <main className="min-h-screen">
      <nav className="glass border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg">R2R <span className="text-blue-400 text-xs">EDGE</span></Link>
        <Link href="/ask" className="text-sm text-zinc-300 hover:text-blue-400">Back to Ask</Link>
      </nav>

      <section className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight">
          Simple, honest <span className="text-blue-400">pricing.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-4 text-sm md:text-base">Truth-only SaaS intelligence. No hidden fees, no founder-data drama.</p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-6">
        {plans.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08*i }}
            className={`rounded-2xl p-6 flex flex-col ${p.highlight ? "bg-blue-600/10 border-2 border-blue-500/50 glow-blue" : "glass border border-zinc-800"}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-lg">{p.name}</h3>
              {p.highlight && <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500 text-white font-bold">POPULAR</span>}
            </div>
            <div className="mb-2">
              <span className="text-3xl font-bold">{p.price}</span>
              <span className="text-zinc-400 text-sm">{p.period}</span>
            </div>
            <p className="text-sm text-zinc-400 mb-5">{p.desc}</p>
            <ul className="space-y-2 text-sm text-zinc-300 flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check size={15} className="text-blue-400 mt-0.5 shrink-0"/> {f}
                </li>
              ))}
            </ul>
            <button onClick={() => checkout(p.name)}
              className={`mt-6 w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition
                ${p.highlight ? "bg-blue-600 hover:bg-blue-500 text-white" : "glass hover:border-blue-500/40 text-zinc-100"}`}>
              {p.cta} <ArrowRight size={14}/>
            </button>
          </motion.div>
        ))}
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-4 text-sm">
        <div className="glass rounded-xl p-4 flex items-start gap-3"><Shield className="text-blue-400 mt-0.5" size={18}/> <div><b>Truth-Only</b><br/><span className="text-zinc-400">No founder/revenue data, ever.</span></div></div>
        <div className="glass rounded-xl p-4 flex items-start gap-3"><Zap className="text-blue-400 mt-0.5" size={18}/> <div><b>Edge-Powered</b><br/><span className="text-zinc-400">Cloudflare Workers, private by default.</span></div></div>
        <div className="glass rounded-xl p-4 flex items-start gap-3"><Check className="text-blue-400 mt-0.5" size={18}/> <div><b>Cancel anytime</b><br/><span className="text-zinc-400">No lock-in, export your data.</span></div></div>
      </section>
    </main>
  );
}
