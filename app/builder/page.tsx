"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowRight, Copy, Check, Layers, Database, Cpu, Sparkles } from "lucide-react";

const SAMPLE = `Business Model: B2B SaaS — subscription + usage-based hybrid.
Core Stack:
- Frontend: Next.js 16 (App Router) + Tailwind CSS
- Backend: Node.js API Routes + Prisma ORM
- Database: PostgreSQL (Shared DB + Row-Level Security)
- Auth: Auth.js / WorkOS
- Payments: Stripe / Razorpay
- Infra: Cloudflare Workers + D1 + R2
Workflow: Signup -> Workspace -> Create -> Share -> Upgrade -> Billing.`;

export default function BuilderPage() {
  const [idea, setIdea] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function build() {
    if (!idea.trim()) return;
    setLoading(true);
    setOutput("");
    // Placeholder — HF Endpoint जुड़ने पर यह सक्रिय होगा
    setTimeout(() => {
      setOutput(SAMPLE);
      setLoading(false);
    }, 900);
  }

  function copy() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <div className="font-bold">R2R <span className="text-blue-400 text-xs">BUILDER</span></div>
        <div className="text-xs text-zinc-500">Idea → Architecture → Deploy Plan</div>
      </nav>

      <section className="max-w-4xl mx-auto px-6 pt-16 pb-8 text-center">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold tracking-tight">
          Turn ideas into <span className="text-blue-400">architecture.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          Describe your SaaS product. R2R returns a structured business model, tech stack, database schema, and deployment plan—truth-only, no fluff.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
          <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Your Idea</label>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={3}
            placeholder="e.g., A subscription billing platform for Indian SMEs with UPI + GST support..."
            className="mt-3 w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500/50 resize-none"
          />
          <div className="mt-4 flex justify-end">
            <button onClick={build} disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm transition-colors">
              {loading ? "Generating..." : <>Generate Blueprint <ArrowRight size={16}/></>}
            </button>
          </div>
        </div>

        {output && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-400">
                <Terminal size={16}/> Blueprint Output
              </div>
              <button onClick={copy} className="text-xs text-zinc-400 hover:text-blue-400 flex items-center gap-1">
                {copied ? <><Check size={13}/> Copied</> : <><Copy size={13}/> Copy</>}
              </button>
            </div>
            <pre className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm whitespace-pre-wrap leading-relaxed text-zinc-200">
              {output}
            </pre>
          </motion.div>
        )}

        <div className="mt-10 grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Sparkles className="text-blue-400 mt-0.5" size={18}/>
            <div><b>Business Model</b><br/><span className="text-zinc-400">Revenue streams, pricing tiers, margin profile.</span></div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Cpu className="text-blue-400 mt-0.5" size={18}/>
            <div><b>Core Stack</b><br/><span className="text-zinc-400">Frontend, backend, auth, payments, infra.</span></div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-start gap-3">
            <Database className="text-blue-400 mt-0.5" size={18}/>
            <div><b>Schema + Deploy</b><br/><span className="text-zinc-400">Multi-tenant DB design and Cloudflare Edge steps.</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
