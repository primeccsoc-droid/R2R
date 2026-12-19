import Link from "next/link";
import { ShieldCheck, Lock, KeyRound, Activity, FileCheck, Globe } from "lucide-react";

export default function SecurityPage() {
  return (
    <main className="container-x py-16 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Security</h1>
      <p className="text-sm text-zinc-400 mb-8">Security is not a feature. It is our foundation.</p>

      <div className="grid md:grid-cols-2 gap-6 text-sm">
        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <Globe size={18} className="text-blue-400"/> 1. Architecture
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Edge-Native: data processed at global edge locations; no single honeypot.</li>
            <li>Private by Default: every project isolated, shared DB with Row-Level Security (RLS).</li>
            <li>Zero Trust: every request verified internally and externally.</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <Lock size={18} className="text-blue-400"/> 2. Encryption
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>In transit: TLS 1.3</li>
            <li>At rest: AES-256</li>
            <li>Secrets: encrypted vault with regular rotation</li>
            <li>Customer-managed keys available on Enterprise plans</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <KeyRound size={18} className="text-blue-400"/> 3. Access Control
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>SSO (SAML / OIDC) + SCIM provisioning</li>
            <li>Role-Based Access Control (Admin, Builder, Viewer)</li>
            <li>MFA enforced for Enterprise</li>
            <li>Audit Logs – complete record of access</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <FileCheck size={18} className="text-blue-400"/> 4. Compliance
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>SOC 2 Type II</li>
            <li>ISO 27001</li>
            <li>GDPR Compliant</li>
            <li>DPDP Act 2023 (India) Compliant</li>
            <li>Data Residency: India / EU / US (Enterprise)</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <Activity size={18} className="text-blue-400"/> 5. Vulnerability Management
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Continuous automated scanning</li>
            <li>Quarterly independent penetration testing</li>
            <li>Responsible Disclosure: security@r2redge.com (48h acknowledgment)</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-400"/> 6. Incident Response
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>24/7 security monitoring</li>
            <li>Breach notification to customers and regulators within 72 hours</li>
            <li>Post-incident report published – full transparency</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <FileCheck size={18} className="text-blue-400"/> 7. Backups and Availability
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Daily encrypted backups, multi-region</li>
            <li>RPO: &lt; 1 Hour, RTO: &lt; 4 Hours (Enterprise)</li>
            <li>DDoS Protection via Private Cloudflare</li>
          </ul>
        </div>

        <div className="surface p-6">
          <h2 className="font-semibold text-base mb-3 flex items-center gap-2">
            <KeyRound size={18} className="text-blue-400"/> 8. Your Responsibilities
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>Use a strong password and enable MFA</li>
            <li>Do not share API keys</li>
            <li>Report suspicious activity immediately</li>
          </ul>
        </div>
      </div>

      <p className="mt-8 text-xs text-zinc-500">
        Trust Center: security@r2redge.com
      </p>

      <div className="mt-10">
        <Link href="/" className="text-sm text-blue-400 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
