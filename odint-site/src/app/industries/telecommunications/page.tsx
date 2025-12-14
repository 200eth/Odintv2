import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { Network, ShieldAlert, FileCheck, Search, LayoutDashboard, ShieldCheck, BellRing } from 'lucide-react'

export default function TelecommunicationsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-purple-900 to-purple-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Telecommunications security"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Telecommunications</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Fixed, Mobile, and ISP operators run vast, distributed networks with fast-moving threats. Lucent brings external threat intelligence, EASM, and MSSP-ready monitoring to protect customers and meet regulator/SLA commitments.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-purple-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-700"><Network className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Distributed Attack Surfaces</h3>
                <p className="text-gray-600">Large, distributed attack surfaces with legacy systems, shadow IT, and frequent credential leaks.</p>
              </div>
              <div className="text-center bg-purple-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-700"><ShieldAlert className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Impersonation & SIM-Swap</h3>
                <p className="text-gray-600">Brand impersonation, SIM-swap fraud vectors, and customer phishing campaigns at scale.</p>
              </div>
              <div className="text-center bg-purple-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-700"><FileCheck className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Regulatory & SLA Pressure</h3>
                <p className="text-gray-600">Operate at service provider pace while meeting MCMC expectations and SLA commitments.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><LayoutDashboard className="h-5 w-5" /></span>
                  <span>Run multi tenant monitoring and dashboards for lines of business and enterprise customers (MSSP ready).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><ShieldCheck className="h-5 w-5" /></span>
                  <span>Detect impersonation domains, fake apps, and phishing infrastructure; enable takedowns and share IOCs with NOC/SOC.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><Network className="h-5 w-5" /></span>
                  <span>Correlate botnet/C2 chatter, DDoS claims, and exploitation signals to prioritize protective actions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><Search className="h-5 w-5" /></span>
                  <span>Use EASM to continuously uncover exposed services and weak cert hygiene across vast IP ranges.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><BellRing className="h-5 w-5" /></span>
                  <span>Automate reporting and alerts to business stakeholders while feeding controls via TAXII/CSV/API.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Telecommunications Infrastructure
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect network infrastructure and customer data with telecom-focused security solutions.
            </p>
            <Link prefetch={false} href="/about-us" aria-label="Get started with telecommunications security" className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Telecommunications Security
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
