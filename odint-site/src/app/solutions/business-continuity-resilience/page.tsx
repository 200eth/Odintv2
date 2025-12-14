import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Shield, RefreshCcw, Server, Cloud, AlertTriangle, LifeBuoy } from "lucide-react";

export default function BusinessContinuityResiliencePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Business Continuity & Resilience"
        subtitle="Maintain operations through attacks and outages with early warnings, prioritized actions, and measurable recovery"
        imageSrc="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Business Continuity & Resilience" }]} />
      </div>
      <section aria-labelledby="problem-solution" className="max-w-7xl mx-auto px-4 py-12">
        <h2 id="problem-solution" className="sr-only">Problem and Solution</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-blue-100 shadow-sm bg-white">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <span className="text-sm font-semibold text-blue-700 uppercase tracking-wide">Issue</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Example of the challenge</h3>
              <p className="text-gray-700 leading-relaxed">
                A ransomware group targets your core systems, forcing branch and online operations to halt and risking service-level breaches.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-blue-100 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-6 w-6 text-blue-800" aria-hidden="true" />
                <span className="text-sm font-semibold text-blue-800 uppercase tracking-wide">Solution</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">What LUCENT can do for you</h3>
              <p className="text-gray-800 leading-relaxed">
                Monitor ransomware ecosystems and leak sites for early warnings tied to your brand and tech stack. Prioritize exposed internet-facing services through EASM and vulnerability intelligence. Provide GenAI-scored alerts, ATT&amp;CK mapping, and recommended actions to reduce downtime. Feed IOCs to SIEM/SOAR, WAF, and EDR/XDR for rapid blocking. Deliver executive-ready dashboards that show risk, actions, and recovery progress.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Build resilient operations</h3>
          <p className="text-blue-100 mb-6">Design continuity plans with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to an expert</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}
