import React from 'react';
import Link from 'next/link';
import {
  Code2,
  Layers,
  Server,
  Headphones,
  CheckCircle2,
  ArrowRight,
  FileCheck,
  Building,
  ShieldAlert,
  Cpu,
  Globe,
  Settings
} from 'lucide-react';
import PortfolioSection from '@/components/PortfolioSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Services & Billing Scope | Infinite Digital LLC',
  description:
    'Comprehensive technical documentation of software engineering, application configuration, multimedia support pipelines, and remote IT infrastructure maintenance provided by Infinite Digital LLC.',
};

export default function ServicesPage() {
  return (
    <div className="space-y-16 pb-20">
      
      {/* HEADER SECTION */}
      <section className="bg-slate-50 border-b border-slate-200/80 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold">
              <Building className="w-3.5 h-3.5" />
              <span>Official Commercial Scope • Infinite Digital LLC</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
              Enterprise Services & Billing Specifications
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Infinite Digital LLC provides contract-bound software configuration, multimedia pipeline optimization, digital broadcasting infrastructure maintenance, and remote IT technical support.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE DETAILS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Service 1: Software & Application Configuration */}
        <div id="software" className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-subtle space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center shrink-0">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">MCC Code 7372 / 5734</span>
                <h2 className="text-2xl font-bold text-slate-900 font-heading">
                  1. Application Configuration & Software Engineering
                </h2>
              </div>
            </div>
            <span className="text-xs font-mono font-semibold px-3 py-1.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200">
              Deliverable Category: Code & Setup
            </span>
          </div>

          <p className="text-slate-600 text-base leading-relaxed">
            We engineer, configure, and deploy proprietary and client-requested application software. Our engineering teams configure frontend frameworks, middleware layer integrations, API routing gateways, and custom database connectors.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm font-heading flex items-center gap-2">
                <Settings className="w-4 h-4 text-brand-600" />
                Custom Application Setup & Scaffolding
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Initial codebase architecture setup, environment variable configuration, secret key isolation, and framework tuning (Next.js, Node.js, React, Python microservices).
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm font-heading flex items-center gap-2">
                <Cpu className="w-4 h-4 text-brand-600" />
                API Orchestration & Webhooks
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Implementation of secure webhook listeners, payment processing API integration, authentication protocols (OAuth2, JWT), and automated rate limiting.
              </p>
            </div>
          </div>

          <div className="bg-blue-50/60 border border-blue-200/70 p-4 rounded-xl text-xs text-blue-900 flex items-start gap-3">
            <FileCheck className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-slate-900 block mb-0.5">Invoicing Legal Justification:</strong>
              Invoices generated under this category cover developer billable hours, software architecture configuration fees, source code licensing deliverables, and repository setup contracts.
            </div>
          </div>
        </div>

        {/* Service 2: Multimedia Support & Pipeline Optimization */}
        <div id="multimedia" className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-subtle space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">MCC Code 7379 / 7389</span>
                <h2 className="text-2xl font-bold text-slate-900 font-heading">
                  2. Multimedia Support & Pipeline Optimization
                </h2>
              </div>
            </div>
            <span className="text-xs font-mono font-semibold px-3 py-1.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200">
              Deliverable Category: Media Infrastructure
            </span>
          </div>

          <p className="text-slate-600 text-base leading-relaxed">
            Infinite Digital LLC setups high-throughput multimedia encoding pipelines and digital media asset workflows. We optimize video compression, HLS/DASH streaming packaging, and content delivery networks for broadcast media.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm font-heading flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-600" />
                Encoding & Transcoding Workflows
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated FFmpeg and cloud GPU transcoding node configuration, adaptive bitrate ladder generation, and multi-format audio/video compilation.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm font-heading flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-indigo-600" />
                Asset Management & DRM Safeguards
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Digital Rights Management (DRM) key server integration, encrypted token verification for streaming endpoints, and media asset storage lifecycle rules.
              </p>
            </div>
          </div>

          <div className="bg-indigo-50/60 border border-indigo-200/70 p-4 rounded-xl text-xs text-indigo-950 flex items-start gap-3">
            <FileCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-slate-900 block mb-0.5">Invoicing Legal Justification:</strong>
              Invoices generated under this category cover multimedia processing configuration, streaming server setups, encoding bandwidth provisioning, and media pipeline maintenance agreements.
            </div>
          </div>
        </div>

        {/* Service 3: Remote IT Infrastructure Support & SLAs */}
        <div id="remote-it" className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-subtle space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center shrink-0">
                <Server className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">MCC Code 7379 / 4899</span>
                <h2 className="text-2xl font-bold text-slate-900 font-heading">
                  3. Remote IT Infrastructure Support & Maintenance
                </h2>
              </div>
            </div>
            <span className="text-xs font-mono font-semibold px-3 py-1.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200">
              Deliverable Category: Recurring Maintenance & SLA
            </span>
          </div>

          <p className="text-slate-600 text-base leading-relaxed">
            We provide remote sysadmin and DevOps maintenance for Linux cloud instances, broadcasting hardware nodes, and enterprise servers. Our Tier 3 engineers monitor network uptime, apply kernel security patches, and respond to critical incidents 24/7/365.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm font-heading flex items-center gap-2">
                <Headphones className="w-4 h-4 text-purple-600" />
                24/7 Remote Monitoring & Incident Response
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Continuous telemetry monitoring, automated alerting, root-cause diagnostics, and rapid emergency intervention for server outages.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm font-heading flex items-center gap-2">
                <Server className="w-4 h-4 text-purple-600" />
                Server Hardening & Patch Management
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                OS patching, firewall rule updates, SSL/TLS certificate renewal automation, and compliance auditing for enterprise infrastructure.
              </p>
            </div>
          </div>

          <div className="bg-purple-50/60 border border-purple-200/70 p-4 rounded-xl text-xs text-purple-950 flex items-start gap-3">
            <FileCheck className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-slate-900 block mb-0.5">Invoicing Legal Justification:</strong>
              Invoices generated under this category cover monthly recurring retainer agreements, remote IT maintenance subscriptions, emergency support billing, and SLA guarantee contracts.
            </div>
          </div>
        </div>

      </section>

      {/* SOFTWARE DISTRIBUTION & LICENSING PORTFOLIO */}
      <PortfolioSection />

      {/* BANKING & AUDIT COMPLIANCE DISCLOSURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <ShieldAlert className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl font-bold font-heading text-white">
              Institutional Compliance & Merchant Transparency
            </h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Infinite Digital LLC operates under rigorous accounting compliance standardizations. Every commercial transaction issued by Infinite Digital LLC corresponds to a signed Service Level Agreement (SLA), a verified Master Services Agreement (MSA), or a detailed Statement of Work (SOW) defining clear technical deliverables.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-slate-400">
            <span>Official Billing Email: <strong className="text-white font-mono">contact@infinite-digital.co</strong></span>
            <span>Jurisdiction: State of Montana, USA</span>
          </div>
        </div>
      </section>

    </div>
  );
}
