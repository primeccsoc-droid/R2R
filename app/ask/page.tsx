"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles, Send, Bot, User, Square, Shield, Copy, Check, History, Terminal, Layers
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
  const [mode, setMode] = useState<"truth" | "builder" | "core">("truth");
  const [clientId, setClientId] = useState("Zomato");
  const [service, setService] = useState("general");
  const [userId, setUserId] = useState("demo-user");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function ask(text?: string) {
    const q = (text ?? prompt).trim();
    if (!q || loading) return;
    setMessages((m) => [...m, { role: "user", content: q }]);
    setPrompt("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, mode, clientId, service, userId }),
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
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Connection error.", source: "System", confidence: "Unknown" }]);
    }
    setLoading(false);
  }

  function stop() {
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">ASK TRUTH</span></Link>
        <div className="flex items-center gap-2">
          <select value={mode} onChange={(e) => setMode(e.target.value as any)}
            className="bg-zinc-900 border border-zinc-800 text-xs rounded-lg px-2 py-1.5">
            <option value="truth">Truth</option>
            <option value="builder">Builder</option>
            <option value="core">Core</option>
          </select>
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-xs rounded-lg px-2 py-1.5">
            <option value="Zomato">Zomato</option>
            <option value="Razorpay">Razorpay</option>
            <option value="Notion">Notion</option>
          </select>
          <span className="text-xs text-zinc-500 flex items-center gap-1.5"><Shield size={12}/> Truth-Only</span>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center pt-16">
            <Sparkles className="mx-auto text-blue-400 mb-4" size={28}/>
            <h2 className="text-2xl font-bold mb-2">Ask R2R — Truth Only</h2>
            <p className="text-zinc-400 text-sm mb-8">Select client, choose mode, and ask.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {SUGGESTIONS.map((s, i) => (
                <button key={i} onClick={() => ask(s)}
                  className="text-left text-sm p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/40">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-5">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Bot size={16} className="text-blue-400"/>
                  </div>
                )}
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap
                  ${m.role === "user" ? "bg-blue-600 text-white rounded-br-md" : "bg-zinc-900 border border-zinc-800 rounded-bl-md"}`}>
                  {m.content}
                  {m.role === "assistant" && (
                    <div className="mt-2 pt-2 border-t border-zinc-800/80 text-[11px] text-zinc-500">
                      Source: {m.source} · Confidence: {m.confidence}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            {loading && <p className="text-xs text-blue-400 pl-11">Processing...</p>}
          </div>
        )}
      </div>

      <div className="border-t border-zinc-800/80 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-end gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }}
            rows={1}
            placeholder="Ask about SaaS multi-tenancy, billing, or architecture..."
            className="flex-1 bg-transparent resize-none px-3 py-2.5 text-sm focus:outline-none"
          />
          {loading ? (
            <button onClick={stop} className="bg-zinc-700 px-4 py-2.5 rounded-xl text-sm flex items-center gap-2">
              <Square size={14}/> Stop
            </button>
          ) : (
            <button onClick={() => ask()} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
              <Send size={15}/> Send
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

