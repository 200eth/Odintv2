import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Search, Eye, UserX, Shield, Globe, Camera, AlertTriangle, CheckCircle } from "lucide-react";

export default function DarkWebExposurePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Dark Web Exposure & Access Broker Sales"
        subtitle="Detect access broker listings; correlate, block, and preserve verifiable evidence"
        imageSrc="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Dark Web Exposure & Access Broker Sales" }]} />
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
                An access broker lists VPN or RDP access to a logistics company’s environment with price and proof.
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
                Detect and alert on access sales tied to your domains, brands, or IPs. Correlate with EASM to identify exposed services used for initial access. Prioritize remediation steps and push IOCs to controls for immediate blocking. Preserve raw posts and screenshots as verifiable evidence. Provide watchlists to track repeat sellers and linked actor networks.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Reduce dark web risk</h3>
          <p className="text-blue-100 mb-6">Illuminate exposure and act fast.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}
