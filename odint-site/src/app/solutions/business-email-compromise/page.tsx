import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Mail, Briefcase, AlertTriangle, Shield, FileText, Search } from "lucide-react";

export default function BusinessEmailCompromisePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Business Email Compromise and Procurement Fraud"
        subtitle="Detect social engineering and protect transactions"
        imageSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "BEC & Procurement Fraud" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Emails", description: "Payloads and metadata", icon: Mail },
            { title: "Vendors", description: "Supplier trust signals", icon: Briefcase },
            { title: "Investigations", description: "Search and cases", icon: Search },
            { title: "Reporting", description: "Evidence and audits", icon: FileText },
            { title: "Alerts", description: "High-risk events", icon: AlertTriangle },
            { title: "Controls", description: "Policies and baselines", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Reduce BEC impact</h3>
          <p className="text-blue-100 mb-6">Harden approvals and vendor workflows.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}