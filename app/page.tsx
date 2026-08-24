import React from 'react';
import Link from 'next/link';
import PortfolioSection from '@/components/PortfolioSection';
import {
  ShieldCheck,
  Server,
  Code2,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Building,
  Zap,
  Activity,
  Lock,
  FileCheck,
  Layers
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-20 lg:space-y-28 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/60">
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Compliance Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 border border-slate-900/10 text-slate-800 text-xs font-semibold mb-6 shadow-subtle">
            <Building className="w-3.5 h-3.5 text-brand-600" />
            <span>Registered US Entity • Montana LLC #1001 S Main St</span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline text-emerald-600 font-bold">Verified Commercial Entity</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] font-heading">
                Enterprise Cloud <br />
                <span className="gradient-text">Infrastructure & Software</span> <br />
                Engineering Services
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
                Infinite Digital LLC delivers high-availability cloud hosting, application configuration, custom multimedia support pipelines, and mission-critical remote IT maintenance for enterprise networks.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-700 rounded-xl shadow-card transition-all duration-200"
                >
                  <span>Explore Service Catalog</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-xl shadow-subtle transition-all duration-200"
                >
                  <FileCheck className="w-5 h-5 text-slate-500" />
                  <span>Entity Profile & Compliance</span>
                </Link>
              </div>

              {/* Key Trust Signals */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>99.99% SLA Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>KYC / AML Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>US Registered LLC</span>
                </div>
              </div>
            </div>

            {/* Right Card / Technical Spec Mockup */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-elevated border border-slate-800 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">
                      Live Telemetry • ID-INFRA-MT01
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">USA / MT-NODE</span>
                </div>

                <div className="space-y-4 font-mono text-sm">
                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
                    <span className="text-slate-400 text-xs">Entity Jurisdiction</span>
                    <span className="text-emerald-400 font-semibold text-xs">State of Montana, USA</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
                    <span className="text-slate-400 text-xs">Infrastructure Status</span>
                    <span className="text-white font-semibold text-xs">Operational (99.99%)</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
                    <span className="text-slate-400 text-xs">Broadcasting Edge Nodes</span>
                    <span className="text-brand-400 font-semibold text-xs">Active Multi-Region CDN</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
                    <span className="text-slate-400 text-xs">Remote Support SLA</span>
                    <span className="text-amber-400 font-semibold text-xs">24/7/365 Tier 3 Engineers</span>
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-400 flex items-center justify-between border-t border-slate-800">
                  <span>Merchant Category Code (MCC)</span>
                  <span className="text-slate-200 font-mono font-bold">5734 / 7372 / 7379</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INSTITUTIONAL CREDIBILITY & BANKING AUDIT BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 shadow-subtle">
          <div className="text-center max-w-3xl mx-auto space-y-2 mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-600 font-heading">
              Corporate Standards & Compliance Overview
            </h2>
            <p className="text-2xl font-bold text-slate-900 font-heading">
              Built for Institutional Trust & Legal Banking Transparency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-slate-700">
            <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center mb-3">
                <Building className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-base font-heading">Registered US LLC</h3>
              <p className="text-xs text-slate-600">
                Official entity registered under Montana LLC Statutes. 1001 S Main St, Kalispell, MT 59901.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-base font-heading">KYC / AML Standardized</h3>
              <p className="text-xs text-slate-600">
                Full transparency with institutional banking and payment partners for clean audit trails.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
                <FileCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-base font-heading">Invoice Legal Coverage</h3>
              <p className="text-xs text-slate-600">
                Comprehensive service scope backing every software invoice, configuration deliverable, and SLA contract.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-base font-heading">Enterprise SLAs</h3>
              <p className="text-xs text-slate-600">
                99.99% network availability, active load management, and 24/7 technical incident resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE BUSINESS & INVOICE JUSTIFICATION MATRIX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 font-heading">
              Core Capabilities
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-heading mt-1">
              Primary Corporate Operating Pillars
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md mt-2 md:mt-0">
            Our operational scope justifies software development, technical setup, and cloud maintenance invoicing under US commercial law.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-heading">
                Software & Application Configuration
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Custom application setup, API integration, client platform configuration, and automated software deployment pipelines for commercial clients.
              </p>
              <ul className="space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600" />
                  <span>Custom App Development & Configuration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600" />
                  <span>API Integration & Webhook Orchestration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600" />
                  <span>Client-Side Middleware & Deployment</span>
                </li>
              </ul>
            </div>
            <Link href="/services#software" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700">
              <span>View Software Deliverables</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-heading">
                Multimedia Support & Pipeline Optimization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Encoding pipeline setup, digital asset processing optimization, media server configuration, and high-performance streaming support.
              </p>
              <ul className="space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  <span>Transcoding & Encoding Pipeline Setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  <span>Adaptive Bitrate (ABR) Optimizations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  <span>Digital Rights & Metadata Management</span>
                </li>
              </ul>
            </div>
            <Link href="/services#multimedia" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700">
              <span>View Multimedia Pipeline Scope</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-heading">
                Infrastructure Maintenance & Remote IT
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                24/7 cloud node monitoring, digital broadcasting system maintenance, remote server patching, and contractual IT support SLAs.
              </p>
              <ul className="space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600" />
                  <span>24/7 Cloud Node & CDN Telemetry</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600" />
                  <span>Remote Linux/Unix Infrastructure Patching</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600" />
                  <span>Contractual SLA & Incident Resolution</span>
                </li>
              </ul>
            </div>
            <Link href="/infrastructure" className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 hover:text-purple-700">
              <span>View Infrastructure Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* SOFTWARE DISTRIBUTION & LICENSING PORTFOLIO */}
      <PortfolioSection />

      {/* METRICS & NUMERICAL DEMONSTRATION */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="space-y-2 p-4">
              <div className="text-4xl sm:text-5xl font-extrabold text-brand-400 font-heading">
                99.99%
              </div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Service Level Agreement (SLA)
              </div>
            </div>
            <div className="space-y-2 p-4 pt-6 md:pt-4">
              <div className="text-4xl sm:text-5xl font-extrabold text-emerald-400 font-heading">
                &lt;15 ms
              </div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Average Global Routing Latency
              </div>
            </div>
            <div className="space-y-2 p-4 pt-6 md:pt-4">
              <div className="text-4xl sm:text-5xl font-extrabold text-purple-400 font-heading">
                24/7/365
              </div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                Remote IT Support Tier 3
              </div>
            </div>
            <div className="space-y-2 p-4 pt-6 md:pt-4">
              <div className="text-4xl sm:text-5xl font-extrabold text-amber-400 font-heading">
                100%
              </div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                US Registered Compliance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-elevated flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Need Enterprise Application Engineering or Cloud Infrastructure Support?
            </h2>
            <p className="text-blue-100 text-base leading-relaxed">
              Partner with Infinite Digital LLC for institutional-grade cloud infrastructure management, application configuration, and remote SLA support.
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl shadow-md transition-all"
            >
              <span>Get Corporate Quote</span>
              <ArrowRight className="w-5 h-5 text-brand-600" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
