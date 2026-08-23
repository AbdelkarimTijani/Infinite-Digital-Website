'use client';

import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Building2,
  ShieldCheck,
  Send,
  CheckCircle2,
  MessageSquare,
  FileCheck,
  AlertCircle
} from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    serviceCategory: 'software',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* HEADER SECTION */}
      <section className="bg-slate-50 border-b border-slate-200/80 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold">
              <Mail className="w-3.5 h-3.5" />
              <span>Corporate Contact & Compliance Portal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
              Get in Touch with Infinite Digital LLC
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Reach out to our engineering and compliance teams for custom application setup, cloud infrastructure hosting inquiries, or banking audit verifications.
            </p>
          </div>
        </div>
      </section>

      {/* FORM & ADDRESS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-subtle space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 font-heading">
                Send a Corporate Inquiry
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Our team responds to institutional inquiries within 24 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl space-y-3 text-emerald-900">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  <h3 className="font-bold text-base font-heading">Inquiry Submitted Successfully</h3>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Thank you for reaching out to Infinite Digital LLC. Your message has been routed to our corporate team at <strong className="font-mono">contact@infinite-digital.co</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-emerald-700 underline pt-2"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Company / Entity *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Corporate Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Service Category *
                  </label>
                  <select
                    value={formData.serviceCategory}
                    onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 bg-white"
                  >
                    <option value="software">Application Configuration & Engineering</option>
                    <option value="multimedia">Multimedia Pipeline Optimization</option>
                    <option value="infrastructure">Cloud Hosting & Broadcasting Nodes</option>
                    <option value="remote-it">Remote IT Support & SLA Maintenance</option>
                    <option value="compliance">KYC / AML / Merchant Compliance Inquiry</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Project Scope or Inquiry Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide technical requirements or compliance audit request details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-700 rounded-xl shadow-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to Infinite Digital LLC</span>
                </button>
              </form>
            )}
          </div>

          {/* Sidebar Official Address & Compliance Box */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Entity Address Card */}
            <div className="bg-slate-900 text-white rounded-2xl p-8 space-y-6 border border-slate-800">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <Building2 className="w-6 h-6 text-brand-400" />
                <div>
                  <h3 className="font-bold text-lg font-heading text-white">Registered Corporate Office</h3>
                  <span className="text-xs text-slate-400">State of Montana, USA</span>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block font-semibold">Address</span>
                    <span className="text-white font-mono leading-relaxed text-sm">
                      Infinite Digital LLC<br />
                      1001 S Main St<br />
                      Kalispell, MT 59901<br />
                      United States
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Mail className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block font-semibold">General & Billing Contact Email</span>
                    <a href="mailto:contact@infinite-digital.co" className="text-brand-400 font-mono text-sm underline">
                      contact@infinite-digital.co
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Merchant Compliance Notice */}
            <div id="compliance" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 shadow-subtle scroll-mt-24">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Banking & Merchant Verification</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Financial institutions, banking audit teams, and merchant payment processors requiring official documentation, W-9 forms, or contract verifications can contact <strong className="text-slate-900 font-mono">contact@infinite-digital.co</strong> directly.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 p-2.5 rounded-lg">
                <FileCheck className="w-4 h-4 text-brand-600" />
                <span>Standardized SOW & SLA contracts provided for all billing</span>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
