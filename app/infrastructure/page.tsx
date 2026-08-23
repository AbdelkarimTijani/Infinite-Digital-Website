import React from 'react';
import Link from 'next/link';
import {
  Server,
  Cpu,
  Globe2,
  Zap,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Database,
  Network
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cloud Infrastructure & High-Availability Nodes | Infinite Digital LLC',
  description:
    'Technical architecture of Infinite Digital LLC cloud hosting nodes, low-latency streaming infrastructure, CDN routing networks, and remote sysadmin telemetries.',
};

export default function InfrastructurePage() {
  return (
    <div className="space-y-16 pb-20">
      
      {/* HERO / HEADER */}
      <section className="bg-slate-50 border-b border-slate-200/80 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <Activity className="w-3.5 h-3.5" />
              <span>Network Telemetry: Operational (99.99% SLA)</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
              Enterprise Cloud Infrastructure & Delivery Nodes
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Infinite Digital LLC engineers high-throughput cloud delivery networks, low-latency streaming broadcasting nodes, and automated failover clusters.
            </p>
          </div>
        </div>
      </section>

      {/* NETWORK ARCHITECTURE METRICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Uptime Reliability</span>
              <Activity className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 font-heading">99.99%</div>
            <p className="text-xs text-slate-600">Contractual SLA backed by automated multi-region failover clusters.</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Edge Routing Latency</span>
              <Zap className="w-4 h-4 text-brand-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 font-heading">&lt; 15 ms</div>
            <p className="text-xs text-slate-600">Optimized BGP routing across North American and European backbone providers.</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Security Hardening</span>
              <Lock className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 font-heading">DDoS Layer 7</div>
            <p className="text-xs text-slate-600">Real-time edge mitigation, rate limiting, and Web Application Firewall (WAF).</p>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SPECIFICATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 font-heading">
            System Specifications
          </h2>
          <p className="text-3xl font-extrabold text-slate-900 font-heading">
            High-Performance Technical Architecture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Node Spec 1 */}
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-lg bg-brand-600 text-white flex items-center justify-center">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Cloud Broadcasting & Streaming Nodes
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dedicated cloud compute nodes engineered specifically for continuous video/audio streaming, low-latency live distribution, and web caching.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>NVMe Storage Arrays with RAID 10 Redundancy</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>10Gbps Uplink Connectivity per Host Cluster</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>HLS & DASH Packaging Acceleration</span>
              </li>
            </ul>
          </div>

          {/* Node Spec 2 */}
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Edge Load Balancing & Global CDN
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Intelligent DNS routing and geo-located edge nodes ensure user traffic is routed to the nearest operational server cluster automatically.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Automated Anycast IP Routing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero-Downtime Dynamic Failover Protocols</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>TLS 1.3 / SSL Encryption Mandate</span>
              </li>
            </ul>
          </div>

          {/* Node Spec 3 */}
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Database Clustering & Automated Backups
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              High-availability PostgreSQL and Redis caching clusters featuring automated point-in-time recovery and off-site encrypted backup replication.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Encrypted AES-256 Backups to S3 Storage</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Read-Replica Load Distribution</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Sub-Second Replication Latency</span>
              </li>
            </ul>
          </div>

          {/* Node Spec 4 */}
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl space-y-4">
            <div className="w-10 h-10 rounded-lg bg-purple-600 text-white flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Remote Telemetry & Monitoring System
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Proprietary internal telemetry agents monitor CPU loads, RAM utilization, bandwidth spikes, and unauthorized intrusion attempts in real time.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>24/7 Automated Syslog Audit Logging</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Instant PagerDuty & Slack Incident Alerts</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Automated Heuristic Anomaly Detection</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* SLA & COMPLIANCE BOX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 space-y-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h3 className="text-2xl font-bold font-heading text-white">
              Require Custom Dedicated Infrastructure Hosting?
            </h3>
            <p className="text-sm text-slate-300">
              Our engineering team can provision isolated server clusters tailored to your enterprise SLA requirements.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors shrink-0"
          >
            <span>Request Infrastructure Consultation</span>
            <ArrowRight className="w-4 h-4 text-brand-600" />
          </Link>
        </div>
      </section>

    </div>
  );
}
