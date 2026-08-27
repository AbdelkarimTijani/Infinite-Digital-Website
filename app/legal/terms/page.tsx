import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, Building2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service & Commercial Agreements | Infinite Digital LLC',
  description:
    'Legal terms of service, billing policies, Master Services Agreement parameters, and service level contracts for Infinite Digital LLC.',
};

export default function TermsPage() {
  return (
    <div className="space-y-12 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
      
      {/* HEADER */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5 text-brand-600" />
          <span>Infinite Digital LLC • Registered Montana Entity</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Terms of Service & Commercial Invoicing Policies
        </h1>
        <p className="text-xs font-mono text-slate-500">
          Last Revised: January 1, 2026 • Official Document ID: ID-TOS-2026-V1
        </p>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="prose prose-slate max-w-none space-y-8 text-sm text-slate-600 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">1. Legal Entity & Jurisdiction</h2>
          <p>
            This website (`https://infinite-digital.co`) and all related commercial services are owned and operated exclusively by <strong>Infinite Digital LLC</strong>, a Registered Limited Liability Company formed under the laws of the State of Montana, USA, with its principal office located at <strong>1001 S Main St, Kalispell, MT 59901, United States</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">2. Scope of Commercial Services</h2>
          <p>
            Infinite Digital LLC provides B2B enterprise digital services, including but not limited to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li><strong>Software & Application Configuration:</strong> Client-side scaffolding, API gateway integration, middleware development, and repository deployment.</li>
            <li><strong>Multimedia Support Pipelines:</strong> Encoding workflow setup, video packaging (HLS/DASH), media server optimization, and digital asset lifecycle management.</li>
            <li><strong>Digital Broadcasting Infrastructure:</strong> Cloud node hosting, edge routing, bandwidth management, and continuous network maintenance.</li>
            <li><strong>Remote IT Maintenance & SLAs:</strong> 24/7 server health telemetry, Linux kernel patching, emergency incident response, and contractual uptime guarantees.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">3. Billing, Payment Processing & Merchant of Record</h2>
          <p>
            All online software licensing, digital products, and SaaS subscriptions are processed securely. <strong>Paddle.com Market Limited</strong> ("Paddle") is our Authorized Merchant of Record for online orders.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li>Paddle provides all customer service inquiries and handles order returns for online purchases.</li>
            <li>Software license keys and digital cloud provisioning details are delivered instantly upon order confirmation.</li>
            <li>All fees are billed in US Dollars (USD) or equivalent local currency.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">4. Service Level Agreement (SLA), Refunds & Cancellations</h2>
          <p>
            Infinite Digital LLC guarantees a target service availability of 99.99% for hosted infrastructure nodes. All refund requests, subscription cancellation procedures, and SLA outage credits are governed by our dedicated <Link href="/legal/refunds" className="text-brand-600 font-semibold underline">Refund & Cancellation Policy</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">5. Governing Law & Contact Details</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the State of Montana, USA, without regard to its conflict of law principles.
          </p>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs space-y-1.5 font-mono">
            <div><strong>Corporate Entity:</strong> Infinite Digital LLC</div>
            <div><strong>Address:</strong> 1001 S Main St, Kalispell, MT 59901, United States</div>
            <div><strong>Official Email:</strong> contact@infinite-digital.co</div>
          </div>
        </section>

      </div>

    </div>
  );
}
