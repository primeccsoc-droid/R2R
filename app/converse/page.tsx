"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MessageSquare, Bot, User, Send, ShieldCheck, AlertCircle,
  CheckCircle2, Cpu, Headphones
} from "lucide-react";

type Conversation = {
  id: string;
  customer: string;
  channel: "WhatsApp" | "Web Chat" | "Email";
  lastMessage: string;
  status: "AI Handling" | "Pending Human" | "Resolved";
  unread: number;
};

type Message = { from: "customer" | "ai" | "human"; text: string; ts: string };

const initialConvos: Conversation[] = [
  {
    id: "CONV-301",
    customer: "Priya Nair",
    channel: "WhatsApp",
    lastMessage: "Can I change my plan mid-cycle?",
    status: "AI Handling",
    unread: 2,
  },
  {
    id: "CONV-302",
    customer: "Vikram Singh",
    channel: "Web Chat",
    lastMessage: "Need refund for duplicate payment.",
    status: "Pending Human",
    unread: 1,
  },
  {
    id: "CONV-303",
    customer: "Neha Kapoor",
    channel: "Email",
    lastMessage: "Where can I download the invoice?",
    status: "Resolved",
    unread: 0,
  },
];

const initialMessages: Record<string, Message[]> = {
  "CONV-301": [
    { from: "customer", text: "Hi, can I change my plan mid-cycle?", ts: "04:12" },
    { from: "ai", text: "Yes! You can upgrade anytime. Pro-rated billing applies. Want me to share the upgrade link?", ts: "04:12" },
    { from: "customer", text: "Yes please.", ts: "04:13" },
  ],
  "CONV-302": [
    { from: "customer", text: "I was charged twice this month.", ts: "03:58" },
    { from: "ai", text: "I see a duplicate charge. I've escalated this to a human agent for immediate refund verification.", ts: "03:59" },
  ],
  "CONV-303": [
    { from: "customer", text: "Where do I download my invoice?", ts: "03:40" },
    { from: "ai", text: "You can download it from Dashboard → Billing → Invoices. Link sent to your email.", ts: "03:40" },
  ],
};

export default function ConversePage() {
  const [convos, setConvos] = useState(initialConvos);
  const [activeId, setActiveId] = useState("CONV-301");
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [input, setInput] = useState("");

  const active = convos.find((c) => c.id === activeId)!;

  function sendHumanReply() {
    if (!input.trim()) return;
    setMessages((prev) => ({
      ...prev,
      [activeId]: [...(prev[activeId] || []), { from: "human", text: input.trim(), ts: "now" }],
    }));
    setConvos((prev) =>
      prev.map((c) => (c.id === activeId ? { ...c, status: "Resolved", unread: 0 } : c))
    );
    setInput("");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Nav */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">CONVERSE</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5">
          <ShieldCheck size={12}/> 90% AI · 10% Human Handoff
        </div>
      </nav>

      {/* Layout */}
      <div className="flex-1 grid lg:grid-cols-3 overflow-hidden">
        {/* Conversations List */}
        <aside className="border-r border-zinc-800/80 p-4 overflow-y-auto">
          <h2 className="text-sm font-semibold text-zinc-300 mb-3 flex items-center gap-2">
            <MessageSquare size={15} className="text-blue-400"/> Conversations
          </h2>
          <div className="space-y-2">
            {convos.map((c) => (
              <button key={c.id} onClick={() => setActiveId(c.id)}
                className={`w-full text-left p-3 rounded-xl border transition
                  ${activeId === c.id ? "bg-zinc-900 border-blue-500/40" : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{c.customer}</span>
                  {c.unread > 0 && (
                    <span className="text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded-full">{c.unread}</span>
                  )}
                </div>
                <p className="text-[11px] text-zinc-500 mt-0.5">{c.channel}</p>
                <p className="text-xs text-zinc-400 mt-1 truncate">{c.lastMessage}</p>
                <span className={`inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full border
                  ${c.status === "Pending Human" ? "border-amber-500/40 text-amber-400 bg-amber-500/10" :
                    c.status === "AI Handling" ? "border-blue-500/40 text-blue-400 bg-blue-500/10" :
                    "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"}`}>
                  {c.status}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Chat Window */}
        <section className="lg:col-span-2 flex flex-col">
          <div className="border-b border-zinc-800/80 px-6 py-3 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-sm">{active.customer}</h3>
              <p className="text-[11px] text-zinc-500">{active.channel} · {active.status}</p>
            </div>
            <button className="text-xs bg-zinc-900 border border-zinc-800 hover:border-blue-500/40 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <Headphones size={13}/> Take Over
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {(messages[activeId] || []).map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.from === "customer" ? "justify-start" : "justify-end"}`}>
                {m.from === "customer" && (
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                    <User size={15} className="text-zinc-300"/>
                  </div>
                )}
                <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm
                  ${m.from === "customer" ? "bg-zinc-900 border border-zinc-800 rounded-bl-md" :
                    m.from === "ai" ? "bg-blue-600/20 border border-blue-500/30 text-blue-100 rounded-br-md" :
                    "bg-emerald-600 text-white rounded-br-md"}`}>
                  {m.from !== "customer" && (
                    <p className="text-[10px] uppercase tracking-wider opacity-70 mb-1 flex items-center gap-1">
                      {m.from === "ai" ? <><Cpu size={11}/> AI</> : <><Headphones size={11}/> Human</>}
                    </p>
                  )}
                  {m.text}
                  <p className="text-[10px] opacity-60 mt-1">{m.ts}</p>
                </div>
                {m.from !== "customer" && (
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${m.from === "ai" ? "bg-blue-500/20 border border-blue-500/30" : "bg-emerald-500/20 border border-emerald-500/30"}`}>
                    {m.from === "ai" ? <Bot size={15} className="text-blue-400"/> : <Headphones size={15} className="text-emerald-400"/>}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="border-t border-zinc-800/80 p-4">
            <div className="flex items-end gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={1}
                placeholder="Type a human reply (10% approval layer)..."
                className="flex-1 bg-transparent resize-none px-3 py-2 text-sm focus:outline-none max-h-24"
              />
              <button onClick={sendHumanReply}
                className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-xl flex items-center gap-1.5 text-sm">
                <Send size={14}/> Send
              </button>
            </div>
            <p className="text-[11px] text-zinc-600 mt-2 flex items-center gap-1.5">
              <AlertCircle size={12}/> AI handles routine queries. Human takeover is used for refunds/complaints.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

