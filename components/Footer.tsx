import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-10">
      <div className="container-x grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="font-bold mb-2">R2R <span className="text-blue-400 text-xs">EDGE</span></div>
          <p className="text-zinc-500 text-xs leading-relaxed">Verified SaaS intelligence for builders and enterprises.</p>
        </div>
        <div>
          <p className="font-medium mb-2">Products</p>
          <ul className="space-y-1.5 text-zinc-500 text-xs">
            <li><Link href="/ask">Ask Truth</Link></li>
            <li><Link href="/builder">Builder</Link></li>
            <li><Link href="/stack">Core Stack</Link></li>
            <li><Link href="/service">ServiceDesk</Link></li>
            <li><Link href="/support">SupportHub</Link></li>
            <li><Link href="/converse">Converse</Link></li>
            <li><Link href="/sales">SalesFlow</Link></li>
            <li><Link href="/campaigns">Campaigns</Link></li>
            <li><Link href="/approvals">Approvals</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium mb-2">Solutions</p>
          <ul className="space-y-1.5 text-zinc-500 text-xs">
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Link href="/integrations">Integrations</Link></li>
            <li><Link href="/enterprise">Enterprise</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/support-ticket">Customer Support</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium mb-2">Company &amp; Legal</p>
          <ul className="space-y-1.5 text-zinc-500 text-xs">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/resources">Resources</Link></li>
            <li><Link href="/login">Sign in</Link></li>
            <li><Link href="/privacy">Privacy Notice</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
            <li><Link href="/security">Security</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x pt-8 mt-8 border-t border-zinc-800/80 text-xs text-zinc-500 text-center">
        © 2026 R2R · reel.top · Built on Qwen3-8B (Apache 2.0) · Truth-Only
      </div>
    </footer>
  );
}
