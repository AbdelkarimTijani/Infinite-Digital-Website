import React from 'react';
import Link from 'next/link';
import { Cpu, Mail, MapPin, Building2, ShieldCheck, ExternalLink } from 'lucide-react';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-slate-200">
          
          {/* Column 1: Corporate Entity Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-slate-200 shadow-subtle bg-white flex items-center justify-center">
                <Image
                  src="/logo.jpg"
                  alt="Infinite Digital Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-heading text-lg font-bold text-slate-900 tracking-tight">
                Infinite Digital LLC
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Enterprise software publisher, cloud infrastructure host, and remote IT service provider registered in Montana, USA.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-md shadow-subtle w-fit">
              <Building2 className="w-4 h-4 text-brand-600" />
              <span>Montana US Entity #LLC-MT</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading">
              Solutions & Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services#software" className="hover:text-brand-600 transition-colors">
                  Application Configuration & Engineering
                </Link>
              </li>
              <li>
                <Link href="/services#multimedia" className="hover:text-brand-600 transition-colors">
                  Multimedia Pipeline Optimization
                </Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-brand-600 transition-colors">
                  Streaming & Content Delivery Nodes
                </Link>
              </li>
              <li>
                <Link href="/services#remote-it" className="hover:text-brand-600 transition-colors">
                  Remote IT Infrastructure Support & SLAs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Banking Verification */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading">
              Compliance & Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/pricing" className="hover:text-brand-600 transition-colors">
                  Pricing & Service Tiers
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-brand-600 transition-colors">
                  Terms of Service & Agreements
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-brand-600 transition-colors">
                  Privacy Policy & Security
                </Link>
              </li>
              <li>
                <Link href="/legal/refunds" className="hover:text-brand-600 transition-colors font-semibold text-brand-600">
                  Refund & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-600 transition-colors">
                  Corporate Governance & Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Registered Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading">
              Registered Office & Contact
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-600 shrink-0 mt-1" />
                <span>1001 S Main St, Kalispell, MT 59901, United States</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-600 shrink-0" />
                <a href="mailto:contact@infinite-digital.co" className="text-slate-900 font-medium hover:text-brand-600 transition-colors">
                  contact@infinite-digital.co
                </a>
              </div>
              <div className="pt-2 flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified Corporate Compliance</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright and legal disclaimer */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="text-center lg:text-left space-y-1">
            <div>
              © 2026 <strong className="text-slate-700">Infinite Digital LLC</strong>. Operating digital properties including{' '}
              <a href="https://mytechsoftware.shop" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                mytechsoftware.shop
              </a>
              ,{' '}
              <a href="https://www.mytechshop.org" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                mytechshop.org
              </a>
              , and verified on{' '}
              <a href="https://marketplace.microsoft.com/en-us/partners/5b2d5a2b-53c3-4bbe-8a85-5befc406e896/overview" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                Microsoft Marketplace
              </a>
              .
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              Paddle is our Authorized Merchant of Record for digital software licensing, SaaS subscriptions, and cloud platform services.
            </div>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link href="/legal/privacy" className="hover:text-slate-800 transition-colors">Privacy Policy</Link>
            <Link href="/legal/terms" className="hover:text-slate-800 transition-colors">Terms of Service</Link>
            <Link href="/legal/refunds" className="hover:text-slate-800 transition-colors text-slate-700 font-semibold">Refund Policy</Link>
            <Link href="/contact" className="hover:text-slate-800 transition-colors">Corporate Audit</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
