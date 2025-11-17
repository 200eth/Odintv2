import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Shield, RefreshCcw, Server, Cloud, AlertTriangle, LifeBuoy } from "lucide-react";

export default function BusinessContinuityResiliencePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Business Continuity & Resilience"
        subtitle="Prepare, withstand, and recover from disruptions"
        imageSrc="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Business Continuity & Resilience" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Risk Assessment", description: "Identify critical dependencies", icon: AlertTriangle },
            { title: "Failover", description: "Active-active strategies", icon: RefreshCcw },
            { title: "Backup & Restore", description: "Reliable recovery plans", icon: LifeBuoy },
            { title: "Cloud Continuity", description: "Multi-region readiness", icon: Cloud },
            { title: "Infrastructure", description: "Server and network resilience", icon: Server },
            { title: "Security", description: "Protect during incidents", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Build resilient operations</h3>
          <p className="text-blue-100 mb-6">Design continuity plans with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to an expert</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}