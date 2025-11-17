import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Shield, Search, Users, Activity, FileText, Camera } from "lucide-react";

export default function LawEnforcementSecurityAgenciesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Law Enforcement & Security Agencies"
        subtitle="Enhance investigations, intelligence, and safety operations"
        imageSrc="https://images.unsplash.com/photo-1533044304797-4f6b88ec06b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Law Enforcement & Security Agencies" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Intelligence", description: "Signals and leads", icon: Camera },
            { title: "Investigations", description: "Pivot across entities", icon: Search },
            { title: "Operations", description: "Workflows and hand-offs", icon: Users },
            { title: "Analytics", description: "Detect anomalies", icon: Activity },
            { title: "Reporting", description: "Case notes and evidence", icon: FileText },
            { title: "Protection", description: "Hardened infrastructure", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Support mission outcomes</h3>
          <p className="text-slate-100 mb-6">Deliver trusted intelligence and safer operations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}