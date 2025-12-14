import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { ShieldAlert, KeyRound, BadgeAlert, Search, Network, FileCheck, LayoutDashboard, UserSearch, Bug, Globe, Activity } from 'lucide-react'

export default function OtherIndustriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Other Industries" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20" priority />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Other Industries</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Lucent extends across diverse sectors with unified external intelligence, DRP, EASM, and automation to deliver quick wins without complex deployments.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><ShieldAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Expanded Attack Surface</h3><p className="text-gray-600">Limited security headcount, fragmented tools, and shadow IT expand the external attack surface.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><BadgeAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Impersonation & Leaks</h3><p className="text-gray-600">Brand impersonation, fraud schemes, and credential leaks hurt trust and revenue.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><FileCheck className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Visibility & Compliance</h3><p className="text-gray-600">Low external visibility slows triage while compliance and audit demands rise.</p></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Provide unified external threat intelligence across Surface, Deep, Dark Web, social platforms, and messaging channels with continuous collection.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Bug className="h-5 w-5" /></span><span>Apply GenAI risk scoring, deduplication, and MITRE ATT&CK mapping to cut noise and prioritize by business impact.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><BadgeAlert className="h-5 w-5" /></span><span>Deliver DRP for brand and VIP protection: detect phishing kits, look alike domains, fake apps, and social media abuse with takedown guidance.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Run EASM to discover assets, exposed services, expired certificates, and misconfigurations, prioritized by external exploitation signals.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><KeyRound className="h-5 w-5" /></span><span>Detect compromised credentials and fraud indicators from breach dumps, stealer logs, and markets, with VIP watchlists and automated reset workflows.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Bug className="h-5 w-5" /></span><span>Provide vulnerability and exploit intelligence on trending CVEs, exploit trading, and zero day signals to steer patching.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><UserSearch className="h-5 w-5" /></span><span>Profile threat actors with activity timelines and TTPs; maintain watchlists and targeted alerts.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><FileCheck className="h-5 w-5" /></span><span>Power investigations with raw data access, metadata, OCR for images, entity extraction, and case management with auditable evidence.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><LayoutDashboard className="h-5 w-5" /></span><span>Orchestrate early warnings and guided remediation using a recommendation library, task ownership, due dates, and closure tracking.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Network className="h-5 w-5" /></span><span>Integrate via STIX/TAXII, REST APIs, and CSV to SIEM, SOAR, EDR/XDR, WAF, and email gateways; send alerts to business stakeholders.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><LayoutDashboard className="h-5 w-5" /></span><span>Offer executive and analyst dashboards with trend widgets and shareable, audit friendly reports aligned to PDPA expectations.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Globe className="h-5 w-5" /></span><span>Enable rapid, cloud native onboarding with role based access and multi tenant operations for groups and MSSPs.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Activity className="h-5 w-5" /></span><span>Track measurable KPIs and service levels to demonstrate continuous improvement and risk reduction.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white"><h2 className="text-3xl font-bold mb-4">Bring Lucent to Your Sector</h2><p className="text-xl mb-6 opacity-90">Adapt the platform to your context with rapid onboarding.</p><Link prefetch={false} href="/about-us" aria-label="Get started with Lucent in your sector" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started</Link></div>
        </div>
      </section>
    </div>
  )
}
