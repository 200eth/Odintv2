import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Mail, Shield, AlertTriangle, Eye, Globe, Link as LinkIcon, CheckCircle } from "lucide-react";

export default function PhishingBrandImpersonationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Phishing & Brand Impersonation"
        subtitle="Identify domains, kits, and channels early; takedowns and exportable IOCs for defense"
        imageSrc="https://images.unsplash.com/photo-1556741533-f6acd6476f16?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Phishing & Impersonation" }]} />
      </div>
      <section aria-labelledby="issue-solution" className="max-w-7xl mx-auto px-4 py-12">
        <h2 id="issue-solution" className="sr-only">Issue and Solution</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-blue-100 shadow-sm bg-white">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <span className="text-sm font-semibold text-blue-700 uppercase tracking-wide">Issue</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Example of the challenge</h3>
              <p className="text-gray-700 leading-relaxed">
                A look alike domain and fake app impersonate a Malaysian eWallet brand to harvest credentials and card data.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-blue-100 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="h-6 w-6 text-blue-800" aria-hidden="true" />
                <span className="text-sm font-semibold text-blue-800 uppercase tracking-wide">Solution</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">What LUCENT can do for you</h3>
              <p className="text-gray-800 leading-relaxed">
                Identify domain permutations, suspicious SSL patterns, and phishing kit infrastructure early. Enable takedown guidance and provide exportable IOCs for mail, web, and endpoint defenses. Track social media and messaging channels for brand and app abuse. Prioritize threats with GenAI scoring to fast-track response. Deliver trend insights to steer awareness and customer protection campaigns.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Protect your brand</h3>
          <p className="text-blue-100 mb-6">Stop phishing before impact.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}
