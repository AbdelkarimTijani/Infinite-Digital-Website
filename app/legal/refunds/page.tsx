import React from 'react';
import Link from 'next/link';
import { Building2, ShieldCheck, Mail, RefreshCw, FileText } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Infinite Digital LLC',
  description:
    'Official refund policy, SLA credit procedures, and subscription cancellation terms for services provided by Infinite Digital LLC.',
};

export default function RefundPolicyPage() {
  return (
    <div className="space-y-12 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
      
      {/* HEADER */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5 text-brand-600" />
          <span>Infinite Digital LLC • Montana US Entity</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
          Refund & Cancellation Policy
        </h1>
        <p className="text-xs font-mono text-slate-500">
          Last Revised: January 1, 2026 • Official Document ID: ID-REFUND-2026-V1
        </p>
      </div>

      {/* CONTENT SECTIONS */}
      <div className="prose prose-slate max-w-none space-y-8 text-sm text-slate-600 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">1. Policy Overview</h2>
          <p>
            At <strong>Infinite Digital LLC</strong> (1001 S Main St, Kalispell, MT 59901, United States), we strive to ensure total client satisfaction with our software engineering deliverables, cloud delivery node hosting, and remote IT SLA maintenance services.
          </p>
          <p>
            This Refund & Cancellation Policy outlines the conditions under which refunds, service credits, or subscription cancellations are processed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">2. 14-Day Money-Back Guarantee (Hosting & Maintenance Retainers)</h2>
          <p>
            We offer a <strong>14-day money-back guarantee</strong> for initial recurring cloud hosting retainers and remote IT maintenance subscriptions.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li>If you are dissatisfied with your server node performance or remote IT onboarding within 14 calendar days of your initial purchase, you may request a 100% refund of your initial retainer fee.</li>
            <li>Refund requests must be submitted in writing to <strong>contact@infinite-digital.co</strong> before the expiration of the 14-day window.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">3. Custom Software Engineering Contracts & SOW Deliverables</h2>
          <p>
            Custom application engineering projects are governed by signed Statements of Work (SOW) or Master Services Agreements (MSA) detailing milestone deliverables:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li>Milestone deposit fees are refundable prior to the commencement of active engineering work.</li>
            <li>Once milestone deliverables are approved and accepted by the client in writing, associated milestone fees become non-refundable.</li>
            <li>If a deliverable fails to conform to documented SOW specifications, Infinite Digital LLC will remediate the software at no additional charge or issue a prorated refund credit for the unfulfilled milestone.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">4. SLA Outage Credits & Service Guarantees</h2>
          <p>
            For cloud broadcasting and delivery node services guaranteed at 99.99% monthly network uptime:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li>If service uptime drops below 99.99% due to an unexcused infrastructure outage, clients are entitled to service credits calculated as a percentage of their monthly recurring fee.</li>
            <li>Service credits will be applied toward subsequent billing cycles or refunded upon request if the retainer is terminated.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">5. Subscription Cancellation Procedure</h2>
          <p>
            Clients may cancel recurring hosting retainers or IT support subscriptions at any time:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            <li>Cancellations can be requested by emailing <strong>contact@infinite-digital.co</strong> at least 3 business days prior to your next recurring billing date.</li>
            <li>Upon cancellation, your services will remain active through the end of the current paid billing period, and no further recurring charges will be incurred.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-heading">6. How to Request a Refund & Merchant Processing</h2>
          <p>
            For online purchases processed via our Authorized Merchant of Record (Paddle):
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-xs text-slate-700">
            <li>You may contact Paddle Buyer Support directly via your order receipt email or contact <strong>contact@infinite-digital.co</strong> with the subject line: <code>Refund Request - [Order Number]</code>.</li>
            <li>Include your order receipt number, billing email address, and reason for refund.</li>
            <li>Approved refunds are credited back to the original payment card or PayPal account via Paddle within 3 to 5 business days.</li>
          </ol>
        </section>

        <section className="space-y-3 border-t border-slate-200 pt-6">
          <h2 className="text-xl font-bold text-slate-900 font-heading">7. Corporate Contact & Compliance</h2>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs space-y-1.5 font-mono">
            <div><strong>Corporate Entity:</strong> Infinite Digital LLC</div>
            <div><strong>Registered Address:</strong> 1001 S Main St, Kalispell, MT 59901, United States</div>
            <div><strong>Official Email:</strong> contact@infinite-digital.co</div>
            <div><strong>Terms of Service:</strong> <Link href="/legal/terms" className="text-brand-600 underline font-sans">View Terms of Service</Link></div>
            <div><strong>Privacy Policy:</strong> <Link href="/legal/privacy" className="text-brand-600 underline font-sans">View Privacy Policy</Link></div>
          </div>
        </section>

      </div>

    </div>
  );
}
