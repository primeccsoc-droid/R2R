import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="container-x py-16 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Privacy Notice</h1>
      <p className="text-xs text-zinc-500 mb-8">Effective Date: 19 December 2026 · Entity: R2R EDGE</p>

      <div className="space-y-6 text-sm text-zinc-300 leading-relaxed">
        <p className="font-medium text-blue-400">Our Commitment: Private by Default. Your data belongs to you. We do not sell it. We do not train public models on it.</p>

        <div>
          <h2 className="font-semibold text-base mb-1">1. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Account Information: Name, email address, company name, job role</li>
            <li>Usage Information: Projects created, API calls, blueprint generations, dashboard activity</li>
            <li>Billing Information: Plan type, payment status, invoices. Payment card details are not stored by us.</li>
            <li>Technical Information: IP address, browser type, device information, security logs</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">2. Information We Do Not Collect or Use</h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>We do not sell personal data</li>
            <li>We do not train AI models on your private client data without explicit consent</li>
            <li>We do not access your private blueprints for marketing purposes</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">3. How We Use Information</h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>To operate and maintain the Service</li>
            <li>To ensure security and prevent fraud</li>
            <li>To process billing and provide customer support</li>
            <li>To improve the product, using only anonymized and aggregated data</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">4. Data Storage and Security</h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
            <li>Multi-tenancy with Row-Level Security (RLS)</li>
            <li>Edge-native architecture – minimal data movement</li>
            <li>SSO / SCIM provisioning for Enterprise plans</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">5. Data Sharing</h2>
          <p className="text-zinc-400">Shared only on your instructions, with trusted sub-processors under equivalent security standards, or when required by law. No advertising partners.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">6. Your Rights – GDPR and DPDP Act (India)</h2>
          <p className="text-zinc-400">Access, Correct, Delete, Export, Withdraw Consent. Contact: privacy@r2redge.com. Response within 30 days. Deletion within 30 days; backups within 90 days.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">7. Cookies</h2>
          <p className="text-zinc-400">Essential and analytics cookies only. No cross-site tracking for advertising.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">8. Children's Privacy</h2>
          <p className="text-zinc-400">Intended for users aged 18 and above.</p>
        </div>

        <div>
          <h2 className="font-semibold text-base mb-1">9. Changes to This Notice</h2>
          <p className="text-zinc-400">Material changes notified 30 days in advance via email and dashboard.</p>
        </div>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm text-blue-400 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
