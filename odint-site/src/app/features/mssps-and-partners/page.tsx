import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Users, Workflow, Shield, Handshake, Cog, Layers } from "lucide-react";

export default function MSSPsAndPartnersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="MSSPs and Partners"
        subtitle="Deploy Lucent with repeatable playbooks and integrations"
        imageSrc="https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "MSSPs and Partners" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Multi-tenant Ops", description: "Scale customers securely", icon: Users },
            { title: "Playbooks", description: "Standardized workflows", icon: Workflow },
            { title: "Service Packaging", description: "Offer curated bundles", icon: Layers },
            { title: "Co-Sell", description: "Joint demand generation", icon: Handshake },
            { title: "Security Baselines", description: "Hardened defaults", icon: Shield },
            { title: "Integrations", description: "SIEM, SOAR, ticketing", icon: Cog },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Partner with Odint</h3>
          <p className="text-purple-100 mb-6">Unlock new services with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Become a partner</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  );
}