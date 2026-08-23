import React from 'react';
import { Building2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy & Data Security | Infinite Digital LLC',
  description:
    'Official privacy policy and data security standards of Infinite Digital LLC (Kalispell, Montana).',
};

export default function PrivacyPage() {
  return (
    <div className="space-y-12 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
      
      {/* HEADER */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5 text-brand-600" />
          <span>Infinite Digital LLC • Montana USA</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Privacy Policy & Data Security Framework
        </h1>
        <p className="text-xs font-mono text-slate-500">
          Last Revised: January 1, 2026 • Official Document ID: ID-PRIV-2026-V1
        </p>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="prose prose-slate max-w-none space-y-8 text-sm text-slate-600 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">1. Data Controller Identity</h2>
          <p>
            <strong>Infinite Digital LLC</strong> (1001 S Main St, Kalispell, MT 59901, United States) acts as the data controller for personal and commercial information collected through our official domain `https://infinite-digital.co` and associated infrastructure services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">2. Information We Collect</h2>
          <p>
            We collect information necessary to fulfill contractual obligations, process payments, and ensure server infrastructure security:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li><strong>Contact Information:</strong> Name, corporate email address, business telephone, company entity name.</li>
            <li><strong>Technical Telemetry:</strong> IP addresses, server log access timestamps, system performance telemetry, and API request data.</li>
            <li><strong>Financial Compliance:</strong> KYC identity verification documents required for payment processing and banking audit.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">3. Security Safeguards</h2>
          <p>
            All data stored or transmitted by Infinite Digital LLC is protected using industry-standard AES-256 encryption at rest and TLS 1.3 encryption in transit. We enforce strict role-based access control (RBAC) across all server nodes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">4. Contact Information</h2>
          <p>
            For privacy requests, data removal inquiries, or compliance audits, please contact our Data Protection Officer at:
          </p>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs space-y-1 font-mono">
            <div>Infinite Digital LLC</div>
            <div>Attn: Data Compliance & Security</div>
            <div>1001 S Main St, Kalispell, MT 59901, United States</div>
            <div>Email: contact@infinite-digital.co</div>
          </div>
        </section>

      </div>

    </div>
  );
}
