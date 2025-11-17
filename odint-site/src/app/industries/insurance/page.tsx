import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Shield, DollarSign, FileText, Users, Lock, Activity } from "lucide-react";

export default function InsurancePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Insurance"
        subtitle="Protect policy data, claims workflows, and customer trust"
        imageSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Insurance" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Claims Integrity", description: "Detect anomalies and fraud", icon: Activity },
            { title: "Policy Data Security", description: "Encrypt and govern records", icon: Lock },
            { title: "Compliance", description: "Regulatory reporting and audits", icon: FileText },
            { title: "Customer Trust", description: "Safeguard identities and portals", icon: Users },
            { title: "Financial Controls", description: "Reduce loss and exposure", icon: DollarSign },
            { title: "Risk Management", description: "Continuous monitoring", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Strengthen insurance operations</h3>
          <p className="text-slate-100 mb-6">Deliver secure, compliant customer experiences.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}