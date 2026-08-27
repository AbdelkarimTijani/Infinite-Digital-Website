import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Server,
  Code2,
  Headphones,
  Zap,
  HelpCircle,
  Building,
  CreditCard,
  RefreshCw
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing & Service Packages | Infinite Digital LLC',
  description:
    'Transparent pricing packages and retainer plans for custom software engineering, cloud infrastructure node hosting, and 24/7 remote IT maintenance SLAs provided by Infinite Digital LLC.',
};

export default function PricingPage() {
  return (
    <div className="space-y-16 pb-20">
      
      {/* HEADER SECTION */}
      <section className="bg-slate-50 border-b border-slate-200/80 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Commercial Service Packages • Infinite Digital LLC</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
              Transparent Enterprise Pricing
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Standardized pricing tiers and custom retainer agreements backing software development, cloud infrastructure node hosting, and mission-critical IT support SLAs.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING TIERS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Tier 1: Remote IT Maintenance & SLA */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-heading">
                  Remote IT Support & SLA
                </h2>
                <p className="text-xs text-slate-500">
                  Essential 24/7 server telemetry monitoring, patching, and SLA incident response.
                </p>
              </div>

              <div className="border-t border-b border-slate-100 py-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900 font-heading">$499</span>
                  <span className="text-xs text-slate-500 font-medium">/ month</span>
                </div>
                <span className="text-[11px] font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md mt-2 inline-block">
                  Billed Monthly Retainer
                </span>
              </div>

              <ul className="space-y-3 text-xs text-slate-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>24/7 Remote Telemetry & Uptime Auditing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Automated Linux Kernel & OS Hardening</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Sub-30 Min Tier-3 Emergency Response SLA</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Monthly Infrastructure Audit Report</span>
                </li>
              </ul>
            </div>

            <Link
              href="/contact?plan=remote-it"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-slate-900 bg-slate-100 hover:bg-purple-600 hover:text-white rounded-xl transition-all"
            >
              <span>Get Started with Support</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Tier 2: Cloud Infrastructure & Node Hosting (Featured) */}
          <div className="bg-white border-2 border-brand-600 rounded-2xl p-8 shadow-elevated relative flex flex-col justify-between space-y-8">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
              Most Popular Infrastructure
            </div>

            <div className="space-y-6 pt-2">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center">
                  <Server className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-heading">
                  Dedicated Cloud Delivery Node
                </h2>
                <p className="text-xs text-slate-500">
                  High-throughput broadcasting server cluster, NVMe storage, and CDN edge routing.
                </p>
              </div>

              <div className="border-t border-b border-slate-100 py-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900 font-heading">$1,299</span>
                  <span className="text-xs text-slate-500 font-medium">/ month</span>
                </div>
                <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md mt-2 inline-block">
                  Includes 99.99% Availability Guarantee
                </span>
              </div>

              <ul className="space-y-3 text-xs text-slate-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>Dedicated High-Spec Node Cluster (NVMe RAID 10)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>10Gbps Edge Bandwidth & HLS Packaging</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>Multi-Region Failover & Anycast IP Routing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>Layer 7 DDoS Protection & TLS Encryption</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>14-Day Satisfaction Guarantee & Refund Terms</span>
                </li>
              </ul>
            </div>

            <Link
              href="/contact?plan=cloud-node"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm transition-all"
            >
              <span>Provision Infrastructure Node</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Tier 3: Custom Application Engineering */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-heading">
                  Software Engineering Contract
                </h2>
                <p className="text-xs text-slate-500">
                  Custom application setup, API gateway integration, and middleware scaffolding.
                </p>
              </div>

              <div className="border-t border-b border-slate-100 py-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold text-slate-900 font-heading">Custom Quote</span>
                  <span className="text-xs text-slate-500 font-medium">/ milestone</span>
                </div>
                <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md mt-2 inline-block">
                  Statement of Work (SOW) Contract
                </span>
              </div>

              <ul className="space-y-3 text-xs text-slate-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Full-Stack Application Development & Setup</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Custom Middleware & Webhook Integrations</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Multimedia Pipeline & DRM Configuration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Complete Repository Code Deliverables & Docs</span>
                </li>
              </ul>
            </div>

            <Link
              href="/contact?plan=custom-sow"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-slate-900 bg-slate-100 hover:bg-indigo-600 hover:text-white rounded-xl transition-all"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* PADDLE PAYMENT PROCESSOR DISCLOSURE & GUARANTEE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-subtle space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-brand-600" />
              <div>
                <h3 className="font-bold text-slate-900 text-lg font-heading">
                  Merchant Fulfillment & Refund Safeguards
                </h3>
                <p className="text-xs text-slate-500">
                  Transactions are securely processed with official merchant statement compliance and clear terms.
                </p>
              </div>
            </div>
            <Link
              href="/legal/refunds"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline"
            >
              <RefreshCw className="w-4 h-4" />
              <span>View Full Refund Policy</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
            <div>
              <strong className="text-slate-900 block font-semibold mb-1">14-Day Refund Window:</strong>
              Recurring hosting and maintenance retainer subscriptions are backed by our 14-day satisfaction refund policy.
            </div>
            <div>
              <strong className="text-slate-900 block font-semibold mb-1">SLA Availability Guarantee:</strong>
              If service uptime falls below the 99.99% target, clients receive prorated service credits or refund adjustments.
            </div>
            <div>
              <strong className="text-slate-900 block font-semibold mb-1">Transparent Billing:</strong>
              All charges correspond to signed Master Services Agreements (MSA), Statements of Work (SOW), or written proposals.
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 font-heading">
            Billing FAQ
          </h2>
          <p className="text-2xl font-bold text-slate-900 font-heading">
            Frequently Asked Billing & Pricing Questions
          </p>
        </div>

        <div className="space-y-4 text-sm text-slate-600">
          <div className="bg-white border border-slate-200 p-5 rounded-xl space-y-1.5">
            <h3 className="font-bold text-slate-900 text-base font-heading">What payment methods are supported?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We support wire transfer, ACH bank settlement, and major credit/debit card payments processed via authorized merchant payment platforms.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl space-y-1.5">
            <h3 className="font-bold text-slate-900 text-base font-heading">How do refunds work for subscription retainers?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Clients may request a full refund within 14 days of initial provisioning if hosting retainers do not meet documented SLA specs. Please review our full <Link href="/legal/refunds" className="text-brand-600 underline">Refund Policy</Link> for detailed steps.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl space-y-1.5">
            <h3 className="font-bold text-slate-900 text-base font-heading">How are custom software engineering milestones billed?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Custom software engineering contracts are billed in milestone installments outlined in the signed Statement of Work (SOW), upon deliverable approval.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
