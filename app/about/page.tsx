import React from 'react';
import Link from 'next/link';
import {
  Building2,
  MapPin,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Globe,
  FileCheck,
  Award,
  ArrowRight,
  Scale,
  CreditCard
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Identity & Entity Profile | Infinite Digital LLC',
  description:
    'Official corporate records, legal US registration details (Kalispell, Montana), compliance framework, and institutional background of Infinite Digital LLC.',
};

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-20">
      
      {/* HEADER SECTION */}
      <section className="bg-slate-50 border-b border-slate-200/80 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Registered US Entity Profile</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
              About Infinite Digital LLC
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Infinite Digital LLC is an institutional software publishing, cloud infrastructure, and IT service company legally registered in the State of Montana, United States.
            </p>
          </div>
        </div>
      </section>

      {/* ENTITY SUMMARY CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-subtle grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading">
              Institutional Corporate Structure
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              Formed to deliver reliable cloud hosting, software application configuration, and remote maintenance, Infinite Digital LLC adheres strictly to US corporate law, accounting transparency, and international banking compliance protocols.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium text-slate-700">
              <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <Building2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Entity: Registered US LLC</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <MapPin className="w-4 h-4 text-brand-600 shrink-0" />
                <span>State: Montana (MT), USA</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>KYC / AML Standardized</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <CreditCard className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Banking KYC Verified</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-xl p-6 space-y-4 border border-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
                Official Registered Constants
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Legal Entity Name</span>
                  <span className="text-white font-bold font-mono text-sm">Infinite Digital LLC</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Registered Physical Address</span>
                  <span className="text-slate-200 font-mono">1001 S Main St, Kalispell, MT 59901, USA</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Official Contact & Compliance Email</span>
                  <a href="mailto:contact@infinite-digital.co" className="text-brand-400 font-mono underline">
                    contact@infinite-digital.co
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block">Primary Web Portal</span>
                  <span className="text-slate-200 font-mono">https://infinite-digital.co</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* MISSION & GOVERNANCE PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 font-heading">
            Corporate Operating Principles
          </h2>
          <p className="text-3xl font-extrabold text-slate-900 font-heading">
            Governance & Financial Compliance Standards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg font-heading">Full Legal Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every client engagement is codified through clear Master Services Agreements (MSAs), Statements of Work (SOWs), and Service Level Agreements (SLAs).
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg font-heading">Banking KYC/AML Ready</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We maintain full compliance documentation and identity verification with tier-1 payment gateways and business banking partners.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-3">
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg font-heading">Enterprise Execution</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Engineered for high reliability, our infrastructure nodes and remote maintenance services guarantee maximum uptime and rapid SLA incident response.
            </p>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold font-heading text-white">
              Questions regarding our legal structure or banking verification?
            </h3>
            <p className="text-xs text-slate-400">
              Contact our compliance team directly at contact@infinite-digital.co
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors shrink-0"
          >
            <span>Contact Compliance Team</span>
            <ArrowRight className="w-4 h-4 text-brand-600" />
          </Link>
        </div>
      </section>

    </div>
  );
}
