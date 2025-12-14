import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { ShieldAlert, BellOff, FileCheck, Search, BrainCircuit, BadgeAlert, Network } from 'lucide-react'

export default function GovernmentPublicSectorPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Government and public sector security"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Government & Public Sector</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Agencies face targeted ransomware, citizen data leakage, and disinformation. Lucent delivers external threat intelligence, GenAI triage, DRP, and audit‑ready reporting to protect services and meet oversight demands.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><ShieldAlert className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Ransomware & Disinformation</h3>
                <p className="text-gray-600">Targeted ransomware, data leakage of citizen records, and disinformation campaigns.</p>
              </div>
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><BellOff className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Alert Fatigue</h3>
                <p className="text-gray-600">Alert fatigue and limited analyst capacity hinder timely mitigation.</p>
              </div>
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><FileCheck className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Oversight & Documentation</h3>
                <p className="text-gray-600">High scrutiny for transparency, resilience, and regulator‑ready documentation.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span>
                  <span>Monitor surface/deep/dark sources and closed communities for early breach and actor activity against agencies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><BrainCircuit className="h-5 w-5" /></span>
                  <span>Leverage GenAI risk scoring to cut noise and elevate real threats with MITRE mapped context.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><BadgeAlert className="h-5 w-5" /></span>
                  <span>Protect brands and leaders with DRP: domain/IP spoofing, social media abuse, and app impersonation detection.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><FileCheck className="h-5 w-5" /></span>
                  <span>Provide raw data access, evidence trails, and audit friendly reporting to support oversight and compliance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Network className="h-5 w-5" /></span>
                  <span>Integrate IOCs into existing stacks to harden defenses without rip and replace.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Advance Secure Public Services</h2>
            <p className="text-xl mb-6 opacity-90">Design resilient citizen experiences with audit‑ready intelligence and controls.</p>
            <Link prefetch={false} href="/about-us" aria-label="Get started with government sector security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Government Security
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
