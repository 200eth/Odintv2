import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Camera, MapPin, Users, Shield, Activity, Bell } from "lucide-react";

export default function PhysicalSecurityThreatSignalsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Physical Security Threat Signals and Event Safety"
        subtitle="Monitor environments and coordinate safer events"
        imageSrc="https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Physical Security" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Surveillance", description: "Visual signals", icon: Camera },
            { title: "Locations", description: "Routes and venues", icon: MapPin },
            { title: "People", description: "Roles and coordination", icon: Users },
            { title: "Analytics", description: "Detect anomalies", icon: Activity },
            { title: "Alerts", description: "Early warning", icon: Bell },
            { title: "Protection", description: "Policies and controls", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Improve event safety</h3>
          <p className="text-blue-100 mb-6">Coordinate trusted on-site operations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}