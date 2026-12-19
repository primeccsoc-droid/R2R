"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Terminal, ArrowRight, Copy, Check, Layers, Database, Cpu,
  Rocket, FileJson, Sparkles
} from "lucide-react";

const TEMPLATES = [
  {
    title: "Subscription Billing SaaS",
    desc: "Usage-based billing for Indian SMEs with GST + UPI.",
    idea: "A subscription billing platform for Indian SMEs with UPI, GST invoices, and usage-based pricing.",
  },
  {
    title: "Project Management SaaS",
    desc: "Multi-tenant workspace for remote engineering teams.",
    idea: "A multi-tenant project management SaaS for remote teams with tasks, docs, and Slack integration.",
  },
  {
    title: "AI Chatbot Platform",
    desc: "Customer support bot with RAG and analytics.",
    idea: "A customer support chatbot platform using RAG, custom knowledge bases, and analytics.",
  },
];

type Blueprint = {
  businessModel: string;
  coreStack: string[];
  schema: string;
  deploy: string[];
};

const SAMPLE: Blueprint = {
  businessModel: "B2B SaaS — hybrid subscription + usage-based pricing. Freemium tier for acquisition, Pro tier for teams, Enterprise for compliance.",
  coreStack: [
    "Frontend: Next.js 16 (App Router) + Tailwind CSS",
    "Backend: Node.js API Routes + Prisma ORM",
    "Database: PostgreSQL (Shared DB + Row-Level Security)",
    "Auth: Auth.js / WorkOS (SSO ready)",
    "Payments: Stripe Billing (global) + Razorpay (India)",
    "Infra: Cloudflare Workers + D1 + R2",
  ],
  schema: `CREATE TABLE tenants (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  plan TEXT DEFAULT 'free',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(id),
  status TEXT,
  current_period_end TIMESTAMPTZ
);`,
  deploy: [
    "1. Deploy frontend to Cloudflare Pages (Next.js build)",
    "2. Deploy API routes to Cloudflare Workers with D1 binding",
    "3. Configure R2 bucket for uploads and backups",
    "4. Add Cloudflare Access policy (Owner email only)",
    "5. Connect custom domain and enable SSL Full Strict",
  ],
};

export default function BuilderPage() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [tab, setTab] = useState<"model" | "stack" | "schema" | "deploy">("model");
  const [copied, setCopied] = useState(false);

  async function build() {
    if (!idea.trim()) return;
    setLoading(true);
    setBlueprint(null);
    setTimeout(() => {
      setBlueprint(SAMPLE);
      setLoading(false);
    }, 900);
  }

  function copyAll() {
    if (!blueprint) return;
    navigator.clipboard.writeText(JSON.stringify(blueprint, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function exportJson() {
    if (!blueprint) return;
    const blob = new Blob([JSON.stringify(blueprint, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "r2r-blueprint.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">BUILDER</span></Link>
        <div className="text-xs text-zinc-500">Idea → Architecture → Deploy Plan</div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-8 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight">
          Turn ideas into <span className="text-blue-400">architecture.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          Describe your SaaS product. R2R returns a structured business model, tech stack, database schema, and deployment plan—truth-only, no fluff.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-24 space-y-6">
        {/* Input */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Your Idea</label>
            <span className="text-[11px] text-zinc-500">1,000 characters max</span>
          </div>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value.slice(0, 1000))}
            rows={3}
            placeholder="e.g., A subscription billing platform for Indian SMEs with UPI + GST support..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500/50 resize-none"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {TEMPLATES.map((t) => (
                <button key={t.title} onClick={() => setIdea(t.idea)}
                  className="text-[11px] px-3 py-1.5 rounded-lg bg-zinc-800/70 border border-zinc-700 text-zinc-300 hover:border-blue-500/40">
                  {t.title}
                </button>
              ))}
            </div>
            <button onClick={build} disabled={loading || !idea.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm">
              {loading ? "Generating..." : <><Sparkles size={15}/> Generate Blueprint</>}
            </button>
          </div>
        </div>

        {/* Output */}
        {blueprint && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-6 py-3">
              <div className="flex items-center gap-1">
                {([
                  ["model", "Business Model", Layers],
                  ["stack", "Core Stack", Cpu],
                  ["schema", "Schema", Database],
                  ["deploy", "Deploy Plan", Rocket],
                ] as const).map(([key, label, Icon]) => (
                  <button key={key} onClick={() => setTab(key as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition
                      ${tab === key ? "bg-blue-600 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}>
                    <Icon size={13}/> {label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={copyAll} className="text-xs text-zinc-400 hover:text-blue-400 flex items-center gap-1">
                  {copied ? <><Check size={13}/> Copied</> : <><Copy size={13}/> Copy</>}
                </button>
                <button onClick={exportJson} className="text-xs text-zinc-400 hover:text-blue-400 flex items-center gap-1">
                  <FileJson size={13}/> Export JSON
                </button>
              </div>
            </div>

            <div className="p-6">
              {tab === "model" && (
                <div>
                  <h3 className="text-sm font-semibold text-blue-400 mb-2">Business Model</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{blueprint.businessModel}</p>
                </div>
              )}
              {tab === "stack" && (
                <div>
                  <h3 className="text-sm font-semibold text-blue-400 mb-3">Core Stack</h3>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    {blueprint.coreStack.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0"/> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tab === "schema" && (
                <div>
                  <h3 className="text-sm font-semibold text-blue-400 mb-3">Database Schema</h3>
                  <pre className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-xs text-zinc-300 overflow-x-auto">
                    {blueprint.schema}
                  </pre>
                </div>
              )}
              {tab === "deploy" && (
                <div>
                  <h3 className="text-sm font-semibold text-blue-400 mb-3">Deployment Plan</h3>
                  <ol className="space-y-2 text-sm text-zinc-300">
                    {blueprint.deploy.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Feature Footer */}
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Layers className="text-blue-400 mt-0.5" size={18}/>
            <div><b>Business Model</b><br/><span className="text-zinc-400">Revenue streams, pricing tiers, margins.</span></div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Cpu className="text-blue-400 mt-0.5" size={18}/>
            <div><b>Core Stack</b><br/><span className="text-zinc-400">Frontend, backend, auth, payments, infra.</span></div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Database className="text-blue-400 mt-0.5" size={18}/>
            <div><b>Schema + Deploy</b><br/><span className="text-zinc-400">Multi-tenant DB design and Edge steps.</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}

