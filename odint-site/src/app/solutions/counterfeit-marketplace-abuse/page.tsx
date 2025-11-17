import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Package, ShoppingCart, AlertTriangle, Shield, Search, Globe } from "lucide-react";

export default function CounterfeitMarketplaceAbusePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Counterfeit & Marketplace Abuse"
        subtitle="Detect fake listings and marketplace manipulation"
        imageSrc="https://images.unsplash.com/photo-1556741533-f6acd6476f16?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Counterfeit & Abuse" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Listings", description: "Identify fakes", icon: Package },
            { title: "Storefronts", description: "Tampering detection", icon: ShoppingCart },
            { title: "Search", description: "Pivot across vendors", icon: Search },
            { title: "Geo", description: "Exposure across regions", icon: Globe },
            { title: "Alerts", description: "High-risk signals", icon: AlertTriangle },
            { title: "Controls", description: "Contain and remediate", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Protect marketplaces</h3>
          <p className="text-blue-100 mb-6">Preserve trust and revenue.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}