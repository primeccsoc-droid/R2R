"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Layers, Database, Shield, CreditCard, Activity, Cpu, ArrowRight } from "lucide-react";

const categories = [
  {
    icon: Database,
    title: "Multi-tenancy",
    items: [
      { name: "Shared DB + RLS", desc: "Lowest cost, tenant_id column with Row-Level Security. Best for SMB SaaS." },
      { name: "Schema per tenant", desc: "Better isolation, slower migrations. Suitable for mid-market." },
      { name: "DB per tenant", desc: "Highest isolation, highest cost. Required for enterprise/compliance." },
    ],
  },
  {
    icon: CreditCard,
    title: "Billing & Pricing",
    items: [
      { name: "Stripe Billing", desc: "Global subscriptions, metered billing, tax, dunning. Best default for SaaS." },
      { name: "Razorpay Subscriptions", desc: "India-focused recurring payments with UPI and GST support." },
      { name: "Proration & Dunning", desc: "Mid-cycle upgrades handled proportionally; failed payments retried automatically." },
    ],
  },
  {
    icon: Shield,
    title: "Auth & Security",
    items: [
      { name: "Auth.js / NextAuth", desc: "Open-source OAuth and session management for Next.js." },
      { name: "WorkOS / Clerk", desc: "Enterprise SSO, SCIM provisioning, RBAC out of the box." },
      { name: "Audit Logs + MFA", desc: "Track who changed what; enforce multi-factor authentication." },
    ],
  },
  {
    icon: Activity,
    title: "Queues & Background Jobs",
    items: [
      { name: "BullMQ / Redis", desc: "Reliable background jobs, retries with backoff, rate limiting." },
      { name: "Temporal", desc: "Durable workflows for complex multi-step business processes." },
      { name: "Inngest", desc: "Event-driven serverless workflows with built-in observability." },
    ],
  },
  {
    icon: Cpu,
    title: "Observability",
    items: [
      { name: "Sentry", desc: "Error tracking with release tagging and stack traces." },
      { name: "PostHog / Plausible", desc: "Product analytics and privacy-first web analytics." },
      { name: "OpenTelemetry", desc: "Vendor-neutral traces, metrics, and logs." },
    ],
  },
];

export default function StackPage() {
  const [open, setOpen] = useState<string | null>("Multi-tenancy");

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">CORE STACK</span></Link>
        <Link href="/ask" className="text-sm text-zinc-400 hover:text-white">Back to Ask</Link>
      </nav>

      <section className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight">
          Core SaaS <span className="text-blue-400">architecture.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          Verified references for production SaaS systems—multi-tenancy, billing, auth, queues, and observability.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 space-y-4">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          const isOpen = open === cat.title;
          return (
            <motion.div key={cat.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(isOpen ? null : cat.title)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-zinc-800/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Icon size={16} className="text-blue-400"/>
                  </div>
                  <span className="font-semibold text-base">{cat.title}</span>
                </div>
                <ArrowRight size={16} className={`text-zinc-500 transition-transform ${isOpen ? "rotate-90" : ""}`}/>
              </button>
              {isOpen && (
                <div className="px-6 pb-6 space-y-4 border-t border-zinc-800/80 pt-4">
                  {cat.items.map((item) => (
                    <div key={item.name} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                      <h4 className="font-semibold text-sm text-blue-300">{item.name}</h4>
                      <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </section>
    </main>
  );
}

