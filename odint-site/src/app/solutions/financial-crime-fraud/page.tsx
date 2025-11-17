import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { DollarSign, Activity, Shield, FileText, Search, AlertTriangle } from "lucide-react";

export default function FinancialCrimeFraudPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Financial Crime & Fraud Prevention"
        subtitle="Detect anomalies and protect financial operations"
        imageSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Financial Crime & Fraud" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Anomaly Detection", description: "Spot fraud patterns", icon: Activity },
            { title: "Investigations", description: "Search and case notes", icon: Search },
            { title: "Reporting", description: "Compliance and audits", icon: FileText },
            { title: "Alerts", description: "High-risk events", icon: AlertTriangle },
            { title: "Controls", description: "Policies and guardrails", icon: Shield },
            { title: "Finance Ops", description: "Secure payments", icon: DollarSign },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Reduce financial risk</h3>
          <p className="text-blue-100 mb-6">Protect revenue and compliance with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}