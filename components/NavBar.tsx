"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, Sun, Moon, LifeBuoy } from "lucide-react";

const groups = [
  {
    label: "Products",
    items: [
      ["Ask Truth", "/ask"],
      ["R2R Builder", "/builder"],
      ["Core Stack", "/stack"],
      ["ServiceDesk", "/service"],
      ["SupportHub", "/support"],
      ["Converse", "/converse"],
      ["SalesFlow", "/sales"],
      ["Campaigns", "/campaigns"],
      ["Approvals", "/approvals"],
    ],
  },
  {
    label: "Solutions",
    items: [
      ["Integrations", "/integrations"],
      ["Enterprise", "/enterprise"],
      ["Dashboard", "/dashboard"],
    ],
  },
  {
    label: "Resources",
    items: [
      ["Documentation", "/resources"],
      ["About", "/about"],
      ["Pricing", "/pricing"],
      ["Customer Support", "/support-ticket"],
    ],
  },
];

export default function NavBar() {
  const [open, setOpen] = useState<string | null>(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md dark:bg-zinc-950/80">
      <div className="container-x h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg tracking-tight">
          R2R <span className="text-blue-400 text-xs font-medium">EDGE</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1 text-sm text-zinc-300">
          {groups.map((g) => (
            <div key={g.label} className="relative"
              onMouseEnter={() => setOpen(g.label)}
              onMouseLeave={() => setOpen(null)}>
              <button className="px-3 py-2 rounded-lg hover:bg-zinc-900 flex items-center gap-1">
                {g.label} <ChevronDown size={14}/>
              </button>
              {open === g.label && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-xl p-2 shadow-xl">
                  {g.items.map(([name, href]) => (
                    <Link key={name} href={href}
                      className="block px-3 py-2 text-sm rounded-lg hover:bg-zinc-800 text-zinc-300">
                      {name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={() => setDark(!dark)} className="p-2 rounded-lg hover:bg-zinc-900 text-zinc-400" title="Toggle theme">
            {dark ? <Sun size={16}/> : <Moon size={16}/>}
          </button>
          <Link href="/login" className="text-sm text-zinc-400 hover:text-white">Sign in</Link>
          <Link href="/ask" className="btn-primary text-sm flex items-center gap-1.5">
            Start Free <ArrowRight size={15}/>
          </Link>
        </div>
      </div>
    </header>
  );
}

