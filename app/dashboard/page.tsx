"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Layers, Plus, ExternalLink, ShieldCheck, Lock, Trash2, ArrowRight
} from "lucide-react";

type Project = {
  id: number;
  name: string;
  domain: string;
  status: "Live" | "In Progress" | "Draft";
  updatedAt: string;
};

const initialProjects: Project[] = [
  { id: 1, name: "R2R Platform", domain: "reel.top", status: "Live", updatedAt: "2026-12-19" },
  { id: 2, name: "SaaS MVP", domain: "saas-mvp.example.com", status: "In Progress", updatedAt: "2026-12-18" },
  { id: 3, name: "Client Portal", domain: "client-portal.example.com", status: "Draft", updatedAt: "2026-12-15" },
];

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [newName, setNewName] = useState("");
  const [newDomain, setNewDomain] = useState("");

  function addProject() {
    if (!newName.trim() || projects.length >= 5) return;
    const next: Project = {
      id: Date.now(),
      name: newName.trim(),
      domain: newDomain.trim() || "not-set",
      status: "Draft",
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setProjects([...projects, next]);
    setNewName("");
    setNewDomain("");
  }

  function removeProject(id: number) {
    setProjects(projects.filter((p) => p.id !== id));
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold">R2R <span className="text-blue-400 text-xs">DASHBOARD</span></Link>
        <div className="text-xs text-zinc-500 flex items-center gap-1.5">
          <Lock size={12}/> Private Workspace
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold tracking-tight">
          Your <span className="text-blue-400">Projects.</span>
        </motion.h1>
        <p className="text-zinc-400 mt-2 text-sm">
          Up to 5 isolated projects per account. Each project maintains its own architecture, schema, and deployment plan.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 grid lg:grid-cols-3 gap-6">
        {/* Projects List */}
        <div className="lg:col-span-2 space-y-4">
          {projects.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between hover:border-blue-500/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <Layers size={18} className="text-blue-400"/>
                </div>
                <div>
                  <h3 className="font-semibold text-base">{p.name}</h3>
                  <p className="text-xs text-zinc-400">{p.domain} · Updated {p.updatedAt}</p>
                  <span className={`inline-block mt-2 text-[11px] px-2 py-0.5 rounded-full border
                    ${p.status === "Live" ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10" :
                      p.status === "In Progress" ? "border-blue-500/40 text-blue-400 bg-blue-500/10" :
                      "border-zinc-700 text-zinc-400 bg-zinc-800/50"}`}>
                    {p.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/builder" className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-blue-400" title="Open in Builder">
                  <ExternalLink size={16}/>
                </Link>
                <button onClick={() => removeProject(p.id)} className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-red-400" title="Remove">
                  <Trash2 size={16}/>
                </button>
              </div>
            </motion.div>
          ))}

          {projects.length === 0 && (
            <div className="text-center py-12 border border-dashed border-zinc-800 rounded-2xl text-zinc-500 text-sm">
              No projects yet. Create your first blueprint on the Builder.
            </div>
          )}
        </div>

        {/* Add Project */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 h-fit">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-400 mb-4">
            <Plus size={16}/> New Project {projects.length}/5
          </div>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Project name"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm mb-3 focus:outline-none focus:border-blue-500/50"
          />
          <input
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="Domain (optional)"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm mb-4 focus:outline-none focus:border-blue-500/50"
          />
          <button onClick={addProject} disabled={projects.length >= 5 || !newName.trim()}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors">
            Add Project <ArrowRight size={15}/>
          </button>
          <p className="text-[11px] text-zinc-500 mt-3 flex items-center gap-1">
            <ShieldCheck size={12}/> Each project is isolated and private by default.
          </p>
        </div>
      </section>
    </main>
  );
}

