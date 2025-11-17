import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { User, Shield, AlertTriangle, Camera, MapPin, Users } from "lucide-react";

export default function ExecutiveVipProtectionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Executive & VIP Protection"
        subtitle="Protect high-profile individuals and sensitive itineraries"
        imageSrc="https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Executive & VIP Protection" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Profiles", description: "Key individuals", icon: User },
            { title: "Itinerary", description: "Routes and venues", icon: MapPin },
            { title: "Surveillance", description: "Threat signals", icon: Camera },
            { title: "Team", description: "Access and roles", icon: Users },
            { title: "Alerts", description: "High-risk events", icon: AlertTriangle },
            { title: "Protection", description: "Policies and controls", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Protect your leaders</h3>
          <p className="text-blue-100 mb-6">Coordinate safer events and travel.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}