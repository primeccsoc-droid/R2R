"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Sparkles, Square } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "SaaS mein multi-tenancy ka best DB pattern kya hai?",
  "Stripe Billing vs Razorpay Subscriptions — kab kya?",
  "Next.js + Postgres + Prisma ka production stack batao",
  "SaaS pricing: freemium vs usage-based — truth?",
];

export default function AskPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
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
        body: JSON.stringify({ question: q }),
        signal: abortRef.current.signal,
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.answer || "No response" }]);
    } catch (e: any) {
      if (e.name !== "AbortError") {
        setMessages((m) => [...m, { role: "assistant", content: "Error: API se connect nahi ho paya." }]);
      }
    }
    setLoading(false);
  }

  function stop() {
    abortRef.current?.abort();
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="glass border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div className="font-bold">R2R <span className="text-blue-400 text-xs">ASK TRUTH</span></div>
        <div className="text-xs text-zinc-500">Truth-Only · No Founder Data</div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center pt-20">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="w-14 h-14 mx-auto rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mb-5 glow-blue">
              <Sparkles className="text-blue-400" size={26}/>
            </motion.div>
            <h2 className="text-2xl font-bold mb-2">Ask R2R — Truth Only</h2>
            <p className="text-zinc-400 text-sm mb-8">SaaS Core + Business Model — no founder data, no guesswork.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {SUGGESTIONS.map((s, i) => (
                <motion.button key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05*i }}
                  onClick={() => ask(s)}
                  className="text-left text-sm p-3 rounded-xl glass hover:border-blue-500/40 transition">
                  {s}
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-5">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <Bot size={16} className="text-blue-400"/>
                  </div>
                )}
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap
                  ${m.role === "user" ? "bg-blue-600 text-white rounded-br-md" : "glass rounded-bl-md"}`}>
                  {m.content}
                </div>
                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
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
                R2R soch raha hai...
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-zinc-800 bg-zinc-950/80 backdrop-blur px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-end gap-2 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-2 focus-within:border-blue-500/50 transition">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }}
            rows={1}
            placeholder="SaaS multi-tenancy, billing, ya stack ke baare mein pucho..."
            className="flex-1 bg-transparent resize-none px-3 py-2.5 text-sm focus:outline-none max-h-32"
          />
          {loading ? (
            <button onClick={stop} className="bg-zinc-700 hover:bg-zinc-600 text-zinc-100 font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm">
              <Square size={14}/> Stop
            </button>
          ) : (
            <button onClick={() => ask()} className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm">
              <Send size={15}/> Ask
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
