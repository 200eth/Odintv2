import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Search, FileText, Camera, Users, Shield, Workflow } from "lucide-react";

export default function IncidentInvestigationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Incident Investigation & Evidence Development"
        subtitle="Collect signals, develop evidence, and resolve incidents"
        imageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Incident Investigation" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Search", description: "Pivot across indicators", icon: Search },
            { title: "Evidence", description: "Attach notes and artifacts", icon: FileText },
            { title: "Signals", description: "Capture visuals and sources", icon: Camera },
            { title: "Workflows", description: "Standardize steps", icon: Workflow },
            { title: "Collaboration", description: "Roles and reviews", icon: Users },
            { title: "Controls", description: "Contain and remediate", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Resolve incidents faster</h3>
          <p className="text-blue-100 mb-6">Unify evidence and workflows with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}