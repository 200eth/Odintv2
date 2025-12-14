import Link from 'next/link'
import { ShieldAlert, Server, BadgeAlert, Search, Activity } from 'lucide-react'
import SafeImage from '@/components/SafeImage'

export default function ManufacturingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1581094794329-c8112b2ae5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Manufacturing security"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Manufacturing</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Discrete, process, and high‑tech manufacturers face ransomware, IP theft, and supplier compromise. Lucent delivers external intelligence, DRP, and EASM to protect production and brands.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-indigo-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"><ShieldAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Ransomware & IP Theft</h3><p className="text-gray-600">Ransomware, IP theft, and supplier compromise leading to production disruption.</p></div>
              <div className="text-center bg-indigo-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"><Server className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Legacy & Exposure</h3><p className="text-gray-600">Legacy assets and exposed endpoints increase the attack surface.</p></div>
              <div className="text-center bg-indigo-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"><BadgeAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Brand Abuse</h3><p className="text-gray-600">Brand abuse and fake vendor sites mislead partners and customers.</p></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700"><Search className="h-5 w-5" /></span><span>Monitor dark web forums for data auctions and access sales tied to plants and brands.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700"><BadgeAlert className="h-5 w-5" /></span><span>Detect impersonation domains and fraudulent marketplaces; enable swift takedown.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700"><Search className="h-5 w-5" /></span><span>Use EASM to discover exposed services across plants and subsidiaries; score by exploitability.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700"><Activity className="h-5 w-5" /></span><span>Correlate actor TTPs and malware families to prioritize controls; export IOCs to EDR/XDR.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg p-8 text-center text-white"><h2 className="text-3xl font-bold mb-4">Secure Your Manufacturing Operations</h2><p className="text-xl mb-6 opacity-90">Protect industrial systems and IP with early‑warning intelligence and controls.</p><Link prefetch={false} href="/about-us" aria-label="Get started with manufacturing security" className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started with Manufacturing Security</Link></div>
        </div>
      </section>
    </div>
  )
}
