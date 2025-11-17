import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Bitcoin, Lock, Shield, Activity, Globe, AlertTriangle } from "lucide-react";

export default function CryptoWeb3RiskPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Crypto and Web3 Risk"
        subtitle="Secure assets, identities, and decentralized operations"
        imageSrc="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Crypto & Web3" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Assets", description: "Wallets and custody", icon: Bitcoin },
            { title: "Access", description: "Keys and governance", icon: Lock },
            { title: "Controls", description: "Policies and baselines", icon: Shield },
            { title: "Monitoring", description: "Anomaly detection", icon: Activity },
            { title: "Geo", description: "Jurisdictional exposure", icon: Globe },
            { title: "Alerts", description: "High-risk events", icon: AlertTriangle },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Secure Web3 operations</h3>
          <p className="text-blue-100 mb-6">Protect assets and governance.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}