import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Landmark, Shield, FileText, Users, Activity, Lock } from "lucide-react";

export default function GovernmentPublicSectorPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Government & Public Sector"
        subtitle="Secure services, citizen data, and critical operations"
        imageSrc="https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Government & Public Sector" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Citizen Services", description: "Trusted portals", icon: Landmark },
            { title: "Compliance", description: "Policy and audit", icon: FileText },
            { title: "Identity Security", description: "Access controls", icon: Lock },
            { title: "Operations", description: "Monitoring and analytics", icon: Activity },
            { title: "Collaboration", description: "Roles and workflows", icon: Users },
            { title: "Protection", description: "Hardened infrastructure", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Advance secure public services</h3>
          <p className="text-slate-100 mb-6">Design resilient citizen experiences.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}