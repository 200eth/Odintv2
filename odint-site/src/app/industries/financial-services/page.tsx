import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import { CreditCard, ShieldCheck, Search, BrainCircuit, Network, ShieldAlert, Server, FileCheck } from 'lucide-react'

export default function FinancialServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Financial services security"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Financial Services</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Banks, Islamic banks, and eWallets face fast-moving fraud, brand impersonation, and exposed attack surfaces. Lucent delivers external threat intelligence, EASM, and AI-driven triage to reduce loss and meet regulatory expectations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center bg-blue-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><CreditCard className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Underground Card Trafficking</h3>
                <p className="text-gray-600">Card and credential data appear on underground markets before legacy controls detect fraud.</p>
              </div>
              <div className="text-center bg-blue-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><ShieldAlert className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Phishing & Brand Abuse</h3>
                <p className="text-gray-600">Phishing, look alike domains, and brand abuse drive account takeover and reputational loss.</p>
              </div>
              <div className="text-center bg-blue-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><Server className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Exposed Attack Surface</h3>
                <p className="text-gray-600">Exposed internet-facing systems and misconfigurations create high-value entry points.</p>
              </div>
              <div className="text-center bg-blue-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><FileCheck className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Regulatory Pressure</h3>
                <p className="text-gray-600">Regulators expect proactive, audit ready external threat intelligence and faster incident reporting.</p>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><CreditCard className="h-5 w-5" /></span>
                  <span>Track credit card trafficking, breach dumps, and info stealer logs to trigger preemptive card blocks and forced resets.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><ShieldCheck className="h-5 w-5" /></span>
                  <span>Detect phishing kits and impersonating domains early; provide takedown guidance and exportable IOCs for blocking.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Search className="h-5 w-5" /></span>
                  <span>Use EASM to discover exposed assets, open ports, and expired SSL; prioritize by active exploitation chatter.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><BrainCircuit className="h-5 w-5" /></span>
                  <span>Apply GenAI scoring and MITRE ATT&CK mapping for rapid triage with executive/analyst dashboards and PDPA friendly reporting.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Network className="h-5 w-5" /></span>
                  <span>Integrate via STIX/TAXII and REST APIs into SIEM/SOAR to automate investigation, resets, and network blocks.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Financial Institution
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your financial operations with industry-leading cybersecurity solutions.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Financial Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
