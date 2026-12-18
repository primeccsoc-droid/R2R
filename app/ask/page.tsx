"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Sparkles, Square, Shield } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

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
        setMessages((m) => [...m, { role: "assistant", content: "Connection error. Please check the API endpoint." }]);
      }
    }
    setLoading(false);
  }

  function stop() {
    abortRef.current?.abort();
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <div className="font-bold">R2R <span className="text-blue-400 text-xs font-medium">ASK TRUTH</span></div>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5"><Shield size={12}/> Verified SaaS Intelligence</div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8">
        {messages.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center pt-16">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="w-14 h-14 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
              <Sparkles className="text-blue-400" size={26}/>
            </motion.div>
            <h2 className="text-2xl font-bold mb-2">Ask R2R</h2>
            <p className="text-zinc-400 text-sm mb-8">Get verified answers on SaaS architecture, billing, and growth—without the guesswork.</p>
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

      <div className="border-t border-zinc-800/80 bg-zinc-950 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-end gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-2 focus-within:border-blue-500/50 transition-colors">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }}
            rows={1}
            placeholder="Ask about SaaS multi-tenancy, billing, or tech stack..."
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
      </div>
    </main>
  );
}
