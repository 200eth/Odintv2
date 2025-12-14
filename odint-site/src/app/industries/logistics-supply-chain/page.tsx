import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { ShieldCheck, Search, KeyRound, Bug, BellRing } from 'lucide-react'

export default function LogisticsSupplyChainPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1544829099-4169baaf2a72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Logistics and Supply Chain"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Logistics & Supply Chain</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">BEC, spoofed domains, and supplier leaks threaten partners and routes. Lucent provides DRP, EASM, and early-warning intelligence to keep operations resilient.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><ShieldCheck className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">BEC & Spoofing</h3>
                <p className="text-gray-600">Business email compromise, spoofed domains, and shipment fraud targeting partners and customers.</p>
              </div>
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><KeyRound className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Supplier Exposure</h3>
                <p className="text-gray-600">Supplier exposure cascades into your environment; credentials and API keys appear in dumps.</p>
              </div>
              <div className="text-center bg-slate-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Bug className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Operational Uptime Risk</h3>
                <p className="text-gray-600">Operational uptime is sensitive to targeted exploitation and ransomware.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><ShieldCheck className="h-5 w-5" /></span><span>Detect brand impersonation and look alike domains across global routes and partner ecosystems.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Monitor supplier mentions and data leaks in underground channels to flag third party risk early.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><KeyRound className="h-5 w-5" /></span><span>Surface credential and token leaks tied to transport systems and portals; trigger resets before abuse.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Bug className="h-5 w-5" /></span><span>Apply EASM and vulnerability intelligence to prioritize fixes on internet exposed OT/IoT and cloud endpoints.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><BellRing className="h-5 w-5" /></span><span>Automate alerts and export IOCs to email security, WAF, and endpoint tools.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Secure End‑to‑End Logistics</h2>
            <p className="text-xl mb-6 opacity-90">Improve resilience and trust across your supply chain.</p>
            <Link prefetch={false} href="/about-us" aria-label="Get started with logistics and supply chain security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started with Supply Chain Security</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
