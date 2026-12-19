import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="container-x py-16 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-xs text-zinc-500 mb-8">Effective Date: 19 December 2026 · Entity: R2R EDGE</p>

      <div className="space-y-6 text-sm text-zinc-300 leading-relaxed">
        <div>
          <h2 className="font-semibold text-base mb-1">1. Acceptance</h2>
          <p className="text-zinc-400">By accessing or using R2R EDGE, you agree to these Terms. If you do not agree, do not use the Service.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">2. The Service</h2>
          <p className="text-zinc-400">R2R EDGE provides Verified SaaS Intelligence: Ask Truth, Builder, Core Stack, ServiceDesk, SupportHub, Converse, SalesFlow, Campaigns, and Approvals.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">3. Accounts</h2>
          <p className="text-zinc-400">You are responsible for account security. False information may lead to suspension. Credentials must not be shared outside your authorized team.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">4. Plans and Billing</h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Zero Plan: ₹0 – 1 Project, 1 Blueprint, 1 AI Audit</li>
            <li>Starter: ₹999/month · Growth: ₹2,499/month · Pro: ₹4,999/month</li>
            <li>Enterprise: Custom pricing – Dedicated endpoint, SLA, Private Cloudflare</li>
            <li>Monthly/yearly billing. Refunds within 7 days if materially unused. Yearly pro-rata eligible.</li>
            <li>Price changes notified 30 days in advance.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">5. Acceptable Use</h2>
          <p className="text-zinc-400">No illegal/harmful/spam/phishing activity, no unauthorized data access, no fake compliance certificates, no bypassing rate limits or security controls. Violation may lead to immediate suspension.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">6. Your Content</h2>
          <p className="text-zinc-400">All ideas, blueprints, and client data remain 100% your property. You grant only a limited license to process content to operate the Service. We claim no ownership.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">7. Truth-Only Disclaimer</h2>
          <p className="text-zinc-400">R2R EDGE answers only from verified sources. If unavailable, the system states it does not know. You remain responsible for verifying AI output. Consult professionals for legal, financial, or medical decisions.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">8. Uptime and SLA</h2>
          <p className="text-zinc-400">Standard Plans: 99.9% uptime target. Enterprise: Custom SLA, Dedicated Support, 99.99% uptime. Planned maintenance notified in advance.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">9. Termination</h2>
          <p className="text-zinc-400">Cancel anytime and export your data. We may terminate for violation with 7 days' notice, or immediately in serious abuse cases.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">10. Limitation of Liability</h2>
          <p className="text-zinc-400">Service provided "as-is". Maximum liability does not exceed the amount paid in the preceding 12 months. Not liable for indirect losses.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">11. Governing Law</h2>
          <p className="text-zinc-400">Governed by the laws of India. Jurisdiction: Mumbai, Maharashtra.</p>
        </div>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm text-blue-400 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
