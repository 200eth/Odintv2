import Image from 'next/image'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'
import { ShieldAlert, KeyRound, Search, ShieldCheck, LayoutDashboard } from 'lucide-react'

export default function HealthcarePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-green-900 to-green-700 flex items-center justify-center">
        <SafeImage
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Healthcare security"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Healthcare</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Hospitals, clinics, and HealthTech face ransomware, credential theft, and exposed systems. Lucent delivers external intelligence, EASM, and guided takedowns to protect PHI and maintain trust.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Key Vulnerabilities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-green-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-700"><ShieldAlert className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Ransomware & Supplier Risk</h3>
                <p className="text-gray-600">Ransomware targeting PHI, legacy system exposure, and third party supplier risk.</p>
              </div>
              <div className="text-center bg-green-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-700"><KeyRound className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Phishing & Credentials</h3>
                <p className="text-gray-600">Staff phishing and credential theft enable lateral movement and service disruption.</p>
              </div>
              <div className="text-center bg-green-50 rounded-lg p-6">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-700"><LayoutDashboard className="h-6 w-6" /></div>
                <h3 className="text-lg font-semibold mb-2">Compliance & Trust</h3>
                <p className="text-gray-600">Compliance and patient trust demand fast, evidence based response.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="md:col-span-2 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">What LUCENT can do for you</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-700"><ShieldAlert className="h-5 w-5" /></span>
                  <span>Monitor ransomware leak sites and markets for hospital mentions, stolen records, and initial access sales.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-700"><KeyRound className="h-5 w-5" /></span>
                  <span>Detect credential leaks tied to clinicians, admins, and vendors; auto prioritize VIP exposure.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-700"><Search className="h-5 w-5" /></span>
                  <span>Use EASM to uncover exposed services, misconfigurations, and weak SSL on internet facing systems.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-700"><ShieldCheck className="h-5 w-5" /></span>
                  <span>Identify phishing kits and fake patient portals; guide takedown and push IOCs to email and web gateways.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-700"><LayoutDashboard className="h-5 w-5" /></span>
                  <span>Provide concise dashboards for leadership with task tracking to closure.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Industry Challenges */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Healthcare Industry Challenges
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">HIPAA Compliance</h3>
                  <p className="text-gray-600">
                    Ensure full compliance with HIPAA regulations and protect patient privacy
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Ransomware Protection</h3>
                  <p className="text-gray-600">
                    Protect against ransomware attacks that can disrupt critical healthcare services
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Medical Device Security</h3>
                  <p className="text-gray-600">
                    Secure connected medical devices and protect patient safety
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Secure Your Healthcare Organization</h2>
            <p className="text-xl mb-6 opacity-90">Protect patient data and ensure rapid, evidence‑based response.</p>
            <Link prefetch={false} href="/about-us" aria-label="Get started with healthcare security" className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Healthcare Security
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
