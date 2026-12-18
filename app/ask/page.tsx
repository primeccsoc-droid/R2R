"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Sparkles, Send, Bot, User, Square, Shield, Copy, Check,
  History, Terminal, Layers, ArrowRight
} from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string; source?: string; confidence?: string };

const SUGGESTIONS = [
  "What is the best database pattern for SaaS multi-tenancy?",
  "Stripe Billing vs. Razorpay Subscriptions: when to use which?",
  "Show me a production stack for Next.js, Postgres, and Prisma.",
  "Freemium vs. usage-based pricing: what works best?",
];

export default function AskPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"ask" | "builder" | "stack">("ask");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function ask(text?: string) {
    const q = (text ?? prompt).trim();
    if (!q || loading) return;
    setMessages((m) => [...m, { role: "user", content: q }]);
    setPrompt("");
    setLoading(true);
    abortRef.current = new AbortController();
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, mode }),
        signal: abortRef.current.signal,
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: data.answer || "No response",
          source: data.source || "R2R",
          confidence: data.confidence || "Unknown",
        },
      ]);
    } catch (e: any) {
      if (e.name !== "AbortError") {
        setMessages((m) => [...m, { role: "assistant", content: "Connection error. Please check API endpoint.", source: "System", confidence: "Unknown" }]);
      }
    }
    setLoading(false);
  }

  function stop() {
    abortRef.current?.abort();
    setLoading(false);
  }

  function copy(idx: number, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }

  const modeMeta = {
    ask: { label: "Ask Truth", icon: Sparkles, placeholder: "Ask about SaaS multi-tenancy, billing, or architecture..." },
    builder: { label: "Builder", icon: Terminal, placeholder: "Describe your SaaS idea for a blueprint..." },
    stack: { label: "Core Stack", icon: Layers, placeholder: "Search stack references: Postgres RLS, Stripe, etc..." },
  } as const;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">ASK TRUTH</span></Link>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            {(["ask", "builder", "stack"] as const).map((k) => {
              const Meta = modeMeta[k];
              const Icon = Meta.icon;
              return (
                <button key={k} onClick={() => setMode(k)}
                  className={`px-3 py-1.5 text-xs rounded-lg flex items-center gap-1.5 transition
                    ${mode === k ? "bg-blue-600 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}>
                  <Icon size={13}/> {Meta.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-zinc-500 flex items-center gap-1.5"><Shield size={12}/> Truth-Only</span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Quick Prompts */}
        <aside className="hidden lg:flex w-64 border-r border-zinc-800/80 p-5 flex-col gap-6">
          <div>
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <History size={13}/> Quick Prompts
            </p>
            <div className="space-y-2">
              {SUGGESTIONS.map((s, i) => (
                <button key={i} onClick={() => ask(s)}
                  className="w-full text-left text-xs p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-blue-500/40 transition-colors text-zinc-300">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-auto text-[11px] text-zinc-500 space-y-1">
            <p>Mode: {modeMeta[mode].label}</p>
            <p>14,030 verified examples</p>
            <p>No founder data</p>
          </div>
        </aside>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
            {messages.length === 0 ? (
              <div className="max-w-2xl mx-auto text-center pt-16">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="w-14 h-14 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
                  <Sparkles className="text-blue-400" size={26}/>
                </motion.div>
                <h2 className="text-2xl font-bold mb-2">Ask R2R — Truth Only</h2>
                <p className="text-zinc-400 text-sm mb-8">Verified SaaS architecture answers. No founder data, no guesswork.</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SUGGESTIONS.map((s, i) => (
                    <motion.button key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05*i }}
                      onClick={() => ask(s)}
                      className="text-left text-sm p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 transition-colors">
                      {s}
                    </motion.button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto space-y-6">
                {messages.map((m, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    {m.role === "assistant" && (
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                        <Bot size={16} className="text-blue-400"/>
                      </div>
                    )}
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed
                      ${m.role === "user" ? "bg-blue-600 text-white rounded-br-md" : "bg-zinc-900 border border-zinc-800 rounded-bl-md"}`}>
                      {m.content}
                      {m.role === "assistant" && (
                        <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
                          <span>Source: {m.source} · Confidence: {m.confidence}</span>
                          <button onClick={() => copy(i, m.content)} className="flex items-center gap-1 hover:text-blue-400">
                            {copiedIdx === i ? <><Check size={12}/> Copied</> : <><Copy size={12}/> Copy</>}
                          </button>
                        </div>
                      )}
                    </div>
                    {m.role === "user" && (
                      <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                        <User size={16} className="text-zinc-300"/>
                      </div>
                    )}
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-blue-400 text-xs pl-11">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"/>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:120ms]"/>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:240ms]"/>
                    Processing request...
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="border-t border-zinc-800/80 bg-zinc-950 px-4 py-4">
            <div className="max-w-3xl mx-auto flex items-end gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-2 focus-within:border-blue-500/50 transition-colors">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }}
                rows={1}
                placeholder={modeMeta[mode].placeholder}
                className="flex-1 bg-transparent resize-none px-3 py-2.5 text-sm focus:outline-none max-h-32"
              />
              {loading ? (
                <button onClick={stop} className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm">
                  <Square size={14}/> Stop
                </button>
              ) : (
                <button onClick={() => ask()} className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm">
                  <Send size={15}/> Send
                </button>
              )}
            </div>
            <p className="text-[11px] text-zinc-600 text-center mt-2">R2R v0.1 · Truth-Only · No founder data · Private Edge</p>
          </div>
        </div>
      </div>
    </main>
  );
}
