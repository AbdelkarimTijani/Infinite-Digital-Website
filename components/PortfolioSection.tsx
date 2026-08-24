import React from 'react';
import { ExternalLink, ShoppingBag, Store, ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export default function PortfolioSection() {
  return (
    <section id="ecosystem" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-8 sm:p-12 shadow-subtle space-y-10 relative overflow-hidden">
        
        {/* Background Subtle Accent Grid */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50/50 rounded-full blur-3xl -z-0 pointer-events-none" />

        {/* Section Header */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>Software Distribution & Licensing Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
              Digital Licensing & E-Commerce Division
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Infinite Digital LLC manages and operates digital retail storefronts and merchant processing in partnership with <strong>TECH SHOP, LLC</strong>.
            </p>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Official Microsoft Partner Network</span>
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Institutional Brand - MyTechShop */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-7 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Store className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                  Institutional Brand
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900 font-heading group-hover:text-brand-600 transition-colors">
                  MyTechShop
                </h3>
                <p className="text-xs text-slate-500 font-mono">www.mytechshop.org</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Corporate digital infrastructure portal and technology services catalog managed under partnership operations.
              </p>
            </div>
            <a
              href="https://www.mytechshop.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-brand-600 hover:text-white rounded-xl transition-all duration-200 group-hover:shadow"
            >
              <span>Visit MyTechShop</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Retail Store - MyTechSoftware */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-7 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                  Retail Store
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900 font-heading group-hover:text-indigo-600 transition-colors">
                  MyTechSoftware
                </h3>
                <p className="text-xs text-slate-500 font-mono">mytechsoftware.shop</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                E-commerce digital software retail storefront operating software licensing fulfillment and digital delivery.
              </p>
            </div>
            <a
              href="https://mytechsoftware.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-indigo-600 hover:text-white rounded-xl transition-all duration-200 group-hover:shadow"
            >
              <span>Visit MyTechSoftware</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 3: Official Microsoft Marketplace Partner Profile */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-7 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                  Official Verification
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900 font-heading group-hover:text-emerald-600 transition-colors">
                  Verified Microsoft Marketplace Profile
                </h3>
                <p className="text-xs text-slate-500 font-mono">Partner ID: 5b2d5a2b...</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Verified Microsoft Marketplace Partner profile validating software distribution compliance and partner credentials.
              </p>
            </div>
            <a
              href="https://marketplace.microsoft.com/en-us/partners/5b2d5a2b-53c3-4bbe-8a85-5befc406e896/overview"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-emerald-600 hover:text-white rounded-xl transition-all duration-200 group-hover:shadow"
            >
              <span>View Microsoft Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Footer Note in Section */}
        <div className="relative z-10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 border-t border-slate-200/80">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Strategic Partnership with <strong>TECH SHOP, LLC</strong> for Software & E-Commerce Operations</span>
          </div>
          <span className="font-mono text-slate-400">Verified Marketplace Partner ID #5b2d5a2b-53c3-4bbe-8a85-5befc406e896</span>
        </div>

      </div>
    </section>
  );
}
