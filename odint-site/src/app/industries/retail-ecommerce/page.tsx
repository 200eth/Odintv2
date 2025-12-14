import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { CreditCard, BadgeAlert, KeyRound, ShieldCheck, Activity } from 'lucide-react'

export default function RetailEcommercePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage src="https://images.unsplash.com/photo-1556741533-f6acd6476f16?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Retail and eCommerce" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20" priority />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Retail & eCommerce</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Retail platforms face skimmers, credential stuffing, and phishing spikes. Lucent delivers external intelligence, DRP, and fraud mitigation to protect revenue and trust.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><CreditCard className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Skimmers & Carding</h3><p className="text-gray-600">Skimmer malware, credential stuffing, and carding forums cause revenue and trust loss.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><BadgeAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Seasonal Phishing</h3><p className="text-gray-600">Seasonal phishing spikes and fake apps target shoppers and staff.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Activity className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Fast‑Moving Fraud</h3><p className="text-gray-600">Fast moving fraud outpaces manual investigation.</p></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><CreditCard className="h-5 w-5" /></span><span>Use credit card fraud mitigation to track stolen card sales tied to your BINs and brands.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><ShieldCheck className="h-5 w-5" /></span><span>Detect phishing kits, fake stores, and app impersonation early; share IOCs with WAF, CDN, and mail filters.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><KeyRound className="h-5 w-5" /></span><span>Monitor credential leaks from customers and staff; drive proactive password resets and MFA prompts.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Activity className="h-5 w-5" /></span><span>Provide trend widgets on active malware and exploited CVEs to steer sprints and patch waves.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white"><h2 className="text-3xl font-bold mb-4">Deliver Trusted Shopping</h2><p className="text-xl mb-6 opacity-90">Protect revenue and customer experience with early warning and DRP.</p><Link prefetch={false} href="/about-us" aria-label="Get started with retail and ecommerce security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started with Retail Security</Link></div>
        </div>
      </section>
    </div>
  )
}
