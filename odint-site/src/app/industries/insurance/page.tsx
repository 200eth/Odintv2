import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { FileCheck, ShieldAlert, Search, ShieldCheck, KeyRound, Network } from 'lucide-react'

export default function InsurancePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Insurance" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20" priority />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Insurance</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Insurers face PII/PHI exposure, impersonation, and phishing. Lucent provides external intelligence, DRP, and integrations to accelerate fraud response and compliance.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><FileCheck className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">PII/PHI Exposure</h3><p className="text-gray-600">Large volumes of PII/PHI attract data brokers and fraud rings.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><ShieldAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Impersonation & Phishing</h3><p className="text-gray-600">Brand impersonation and policyholder phishing drive claims fraud and ATO.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><FileCheck className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Compliance Pressure</h3><p className="text-gray-600">Compliance pressure for proactive, documented risk management.</p></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Monitor dark web markets and leak sites for policyholder and claims data, with rapid severity scoring.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><ShieldCheck className="h-5 w-5" /></span><span>Identify phishing kits and fake agent sites; supply IOCs and takedown actions to protect customers.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><KeyRound className="h-5 w-5" /></span><span>Detect staff and partner credential exposure; enforce resets and watchlists for high risk roles.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Network className="h-5 w-5" /></span><span>Integrate feeds into fraud analytics and SIEM/SOAR to accelerate case investigation.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white"><h2 className="text-3xl font-bold mb-4">Strengthen Insurance Operations</h2><p className="text-xl mb-6 opacity-90">Deliver secure, compliant customer experiences with faster fraud response.</p><Link prefetch={false} href="/about-us" aria-label="Get started with insurance security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started with Insurance Security</Link></div>
        </div>
      </section>
    </div>
  )
}
