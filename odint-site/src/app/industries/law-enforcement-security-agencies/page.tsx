import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { Search, FileCheck, Clock, UserSearch, BadgeAlert, Network } from 'lucide-react'

export default function LawEnforcementSecurityAgenciesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1533044304797-4f6b88ec06b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Law Enforcement and Security Agencies"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Law Enforcement & Security Agencies</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Investigations need visibility into restricted channels and verifiable evidence at speed. Lucent provides external intelligence, case-ready data, and rapid pivots across entities.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Search className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Restricted Channel Visibility</h3>
                <p className="text-gray-600">Need visibility into restricted forums and encrypted channels to track actors and campaigns.</p>
              </div>
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><FileCheck className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Evidence & Timelines</h3>
                <p className="text-gray-600">Case work requires verifiable sources, timelines, and exportable evidence.</p>
              </div>
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Clock className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Rapid Pivoting</h3>
                <p className="text-gray-600">Rapid pivoting across entities (actors, wallets, domains, IPs) is time critical.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><UserSearch className="h-5 w-5" /></span>
                  <span>Profile threat actors with activity timelines, interests, and entities; watch lists for groups targeting Malaysia.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><FileCheck className="h-5 w-5" /></span>
                  <span>Provide raw posts, metadata, and OCR extracted image text for searchable, citable evidence.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span>
                  <span>Use Explore for ad hoc queries across actors, CVEs, malware, and infrastructure; group into cases with annotations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Network className="h-5 w-5" /></span>
                  <span>Export IOCs and reports to partner systems and share across inter agency workflows securely.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Support Mission Outcomes</h2>
            <p className="text-xl mb-6 opacity-90">Deliver trusted intelligence and safer operations with case‑ready evidence.</p>
            <Link prefetch={false} href="/about-us" aria-label="Get started with law enforcement security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Law Enforcement Security
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
