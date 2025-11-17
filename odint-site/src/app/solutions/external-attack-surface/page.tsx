import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Globe, Server, Network, Cable, Activity, Shield } from "lucide-react";

export default function ExternalAttackSurfacePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="External Attack Surface & Shadow IT"
        subtitle="Discover exposed assets and shadow services"
        imageSrc="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "External Attack Surface" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Domains", description: "Inventory and risk", icon: Globe },
            { title: "Servers", description: "Exposed ports and services", icon: Server },
            { title: "Networks", description: "Topology and flows", icon: Network },
            { title: "Messaging", description: "Event bus integrity", icon: Cable },
            { title: "Analytics", description: "Spot anomalies", icon: Activity },
            { title: "Controls", description: "Harden and remediate", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Reduce external risk</h3>
          <p className="text-blue-100 mb-6">Illuminate the perimeter with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}