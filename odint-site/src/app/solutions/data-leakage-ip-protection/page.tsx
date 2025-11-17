import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { FileText, Shield, Lock, Eye, Database, Link as LinkIcon } from "lucide-react";

export default function DataLeakageIpProtectionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Data Leakage & IP Protection"
        subtitle="Safeguard sensitive data and intellectual property"
        imageSrc="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Data Leakage & IP Protection" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "DLP", description: "Policies and discovery", icon: FileText },
            { title: "Encryption", description: "At rest and in transit", icon: Lock },
            { title: "Monitoring", description: "Access and usage", icon: Eye },
            { title: "Datastores", description: "Classification and controls", icon: Database },
            { title: "Leak Paths", description: "Links and exfil routes", icon: LinkIcon },
            { title: "Protection", description: "Controls and guardrails", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Protect sensitive assets</h3>
          <p className="text-blue-100 mb-6">Discover, classify, and prevent leakage.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}