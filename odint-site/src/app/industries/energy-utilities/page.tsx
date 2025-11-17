import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Zap, Factory, Shield, Cable, Activity, Users } from "lucide-react";

export default function EnergyUtilitiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Energy & Utilities"
        subtitle="Protect OT, grid operations, and customer services"
        imageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Energy & Utilities" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Grid Monitoring", description: "Detect instability", icon: Zap },
            { title: "Plant Security", description: "Harden industrial systems", icon: Factory },
            { title: "Operator Access", description: "Role-based controls", icon: Users },
            { title: "Network Reliability", description: "Resilient messaging", icon: Cable },
            { title: "Anomaly Detection", description: "Spot threats early", icon: Activity },
            { title: "Policy Controls", description: "Standards and compliance", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Modernize secure operations</h3>
          <p className="text-slate-100 mb-6">Reduce risk across OT and IT environments.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}