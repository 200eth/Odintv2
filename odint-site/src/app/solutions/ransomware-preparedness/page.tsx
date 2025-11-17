import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { AlertTriangle, Shield, Lock, Server, Database, RefreshCcw } from "lucide-react";

export default function RansomwarePreparednessPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Ransomware Preparedness & Leak Site Monitoring"
        subtitle="Prevent, detect, and recover from ransomware events"
        imageSrc="https://images.unsplash.com/photo-1556157382-97eda2d0222b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Ransomware Preparedness" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Leak Site Monitoring", description: "Early exposure alerts", icon: AlertTriangle },
            { title: "Endpoint Hardening", description: "Reduce attack surface", icon: Shield },
            { title: "Access Controls", description: "Contain blast radius", icon: Lock },
            { title: "Server Resilience", description: "Snapshots and restore", icon: Server },
            { title: "Data Backups", description: "Immutable storage", icon: Database },
            { title: "Recovery Plans", description: "Test and drill", icon: RefreshCcw },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Strengthen ransomware readiness</h3>
          <p className="text-blue-100 mb-6">Prepare detection and recovery with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}