import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Camera, MapPin, AlertTriangle, Shield, Search, Activity } from "lucide-react";

export default function WildlifePoachingEnvironmentalCrimePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Wildlife Poaching & Environmental Crime"
        subtitle="Monitor threats and protect ecosystems"
        imageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Wildlife & Environmental Crime" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Surveillance", description: "Visual signals", icon: Camera },
            { title: "Locations", description: "Routes and hotspots", icon: MapPin },
            { title: "Investigations", description: "Search and cases", icon: Search },
            { title: "Analytics", description: "Detect anomalies", icon: Activity },
            { title: "Alerts", description: "High-risk signals", icon: AlertTriangle },
            { title: "Protection", description: "Policies and controls", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Protect wildlife and environments</h3>
          <p className="text-blue-100 mb-6">Operationalize conservation outcomes.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}