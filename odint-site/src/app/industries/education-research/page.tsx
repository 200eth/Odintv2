import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { Network, BadgeAlert, BellOff, Search, ShieldCheck, LayoutDashboard } from 'lucide-react'

export default function EducationResearchPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <SafeImage src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Education and Research" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20" priority />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Education & Research</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Universities and colleges face open network risks, phishing, and research IP theft. Lucent delivers external intelligence, DRP, and EASM with dashboards for diverse stakeholders.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><Network className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Open Network Exposure</h3><p className="text-gray-600">Open networks increase credential theft and lateral movement risk.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><BadgeAlert className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Phishing & IP Theft</h3><p className="text-gray-600">Phishing against students and faculty, and theft of research data/IP.</p></div>
              <div className="text-center bg-slate-50 rounded-lg p-6"><div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700"><BellOff className="h-6 w-6" /></div><h3 className="text-lg font-semibold mb-2">Limited Analyst Capacity</h3><p className="text-gray-600">Limited analyst capacity to investigate across diverse sub domains and labs.</p></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Monitor breaches and info stealer logs for edu accounts at scale; fast filtering for departments and VIPs.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><ShieldCheck className="h-5 w-5" /></span><span>Detect look alike portals and social impersonations; provide takedown guidance and IOCs.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><Search className="h-5 w-5" /></span><span>Use EASM to map exposed services and lab endpoints; prioritize by exploitation signals.</span></li>
                <li className="flex items-start gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700"><LayoutDashboard className="h-5 w-5" /></span><span>Deliver executive/analyst dashboards with task tracking for deans, IT, and research leads.</span></li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg p-8 text-center text-white"><h2 className="text-3xl font-bold mb-4">Advance Secure Learning</h2><p className="text-xl mb-6 opacity-90">Protect communities and research outcomes with evidence‑backed actions.</p><Link prefetch={false} href="/about-us" aria-label="Get started with education and research security" className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started with Education Security</Link></div>
        </div>
      </section>
    </div>
  )
}
