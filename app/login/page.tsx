"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    alert(`Auth placeholder: ${email}. Cloudflare Access / NextAuth will handle this in production.`);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <nav className="border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">EDGE</span></Link>
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">Back to Home</Link>
      </nav>

      <section className="flex-1 flex items-center justify-center px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
            <Lock size={20} className="text-blue-400"/>
          </div>
          <h1 className="text-2xl font-bold">Sign in to R2R</h1>
          <p className="text-sm text-zinc-400 mt-1 mb-6">Private workspace access. Invite-only during beta.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-zinc-400">Email address</label>
              <div className="mt-1.5 flex items-center bg-zinc-950 border border-zinc-800 rounded-xl px-3">
                <Mail size={15} className="text-zinc-500"/>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-transparent px-3 py-2.5 text-sm focus:outline-none"
                  required
                />
              </div>
            </div>
            <button type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors">
              Continue <ArrowRight size={15}/>
            </button>
          </form>

          <p className="text-[11px] text-zinc-500 mt-5 flex items-center gap-1.5">
            <ShieldCheck size={12}/> Protected by Cloudflare Access (SSO ready).
          </p>
        </motion.div>
      </section>
    </main>
  );
}

