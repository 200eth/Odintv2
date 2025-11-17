import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Users, Package, Truck, Shield, Activity, Link as LinkIcon } from "lucide-react";

export default function SupplyChainRiskPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Supply Chain & Third‑Party Risk"
        subtitle="Assess partners, logistics, and shared systems"
        imageSrc="https://images.unsplash.com/photo-1544829099-4169baaf2a72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Supply Chain Risk" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Partners", description: "Due diligence", icon: Users },
            { title: "Inventory", description: "Integrity and tamper", icon: Package },
            { title: "Logistics", description: "Routes and carriers", icon: Truck },
            { title: "Relationships", description: "Mappings and contracts", icon: LinkIcon },
            { title: "Analytics", description: "Anomaly detection", icon: Activity },
            { title: "Controls", description: "Policies and baselines", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Strengthen your ecosystem</h3>
          <p className="text-blue-100 mb-6">Reduce risk across partners and logistics.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}