import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { ShieldAlert, Search, FileCheck, BadgeAlert, Bug, Network } from 'lucide-react'

export default function EnergyUtilitiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Energy and Utilities"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Energy & Utilities</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Nation‑state and criminal targeting of public services and mixed IT/OT estates require early visibility and resilient operations. Lucent delivers external signals, EASM, and actionable controls.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><ShieldAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Targeting of Services</h3><p className="text-gray-600">Nation state and criminal targeting of public services and mixed IT/OT estates.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Search className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Limited External Visibility</h3><p className="text-gray-600">Limited visibility into external reconnaissance, exploit trading, and access sales.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><FileCheck className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Downtime & Oversight</h3><p className="text-gray-600">High cost of downtime and regulatory oversight on resilience.</p></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><BadgeAlert className="h-5 w-5" /></span><span>Track actor discussions, access offers, and malware targeting critical infrastructure sectors.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Use EASM to find exposed interfaces, remote access credentials, and expired certs visible to attackers.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Bug className="h-5 w-5" /></span><span>Prioritize vulnerabilities by active exploitation chatter, not just CVSS, to focus scarce patch windows.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Network className="h-5 w-5" /></span><span>Feed IOCs and takedown actions into SOC runbooks; measure closure in dashboards.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white"><h2 className="text-3xl font-bold mb-4">Modernize Secure Operations</h2><p className="text-xl mb-6 opacity-90">Reduce risk across OT and IT with early warning and controls.</p><Link prefetch={false} href="/about-us" aria-label="Get started with energy and utilities security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started with Energy & Utilities Security</Link></div>
        </div>
      </section>
    </div>
  )
}
