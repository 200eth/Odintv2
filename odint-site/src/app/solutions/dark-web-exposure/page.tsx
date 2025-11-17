import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Search, Eye, UserX, Shield, Globe, Camera } from "lucide-react";

export default function DarkWebExposurePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Dark Web Exposure & Access Broker Sales"
        subtitle="Monitor leak sites, brokers, and underground forums"
        imageSrc="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Dark Web Exposure" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Leak Sites", description: "Company mentions", icon: Camera },
            { title: "Brokers", description: "Access sales and listings", icon: UserX },
            { title: "Search", description: "Pivot across aliases", icon: Search },
            { title: "Surveillance", description: "Watch channels", icon: Eye },
            { title: "Exposure Map", description: "Global footprint", icon: Globe },
            { title: "Controls", description: "Contain and remediate", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Reduce dark web risk</h3>
          <p className="text-blue-100 mb-6">Illuminate exposure and act fast.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}