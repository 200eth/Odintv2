import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Truck, Package, Cable, Shield, Activity, Users } from "lucide-react";

export default function LogisticsSupplyChainPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Logistics & Supply Chain"
        subtitle="Secure partners, routes, and operational data"
        imageSrc="https://images.unsplash.com/photo-1544829099-4169baaf2a72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Logistics & Supply Chain" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Route Integrity", description: "Track and monitor shipments", icon: Truck },
            { title: "Partner Risk", description: "Third-party due diligence", icon: Users },
            { title: "Inventory Security", description: "Tamper detection and alerts", icon: Package },
            { title: "Network Reliability", description: "Messaging and events", icon: Cable },
            { title: "Operational Analytics", description: "Spot anomalies", icon: Activity },
            { title: "Controls", description: "Policies and enforcement", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Secure end-to-end logistics</h3>
          <p className="text-slate-100 mb-6">Improve resilience and trust across your supply chain.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}