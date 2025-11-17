import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Cog, Boxes, Layers, Server, Cable, Workflow } from "lucide-react";

export default function IntegrationsAndArchitecturePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Integrations and Architecture"
        subtitle="Composable, secure, and integration-ready"
        imageSrc="https://images.unsplash.com/photo-1556782929-7b99f6a5c0f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "Integrations and Architecture" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Adapters", description: "SIEM, SOAR, IAM", icon: Cog },
            { title: "Data Pipelines", description: "Stream and batch", icon: Workflow },
            { title: "Microservices", description: "Scalable runtime", icon: Server },
            { title: "Event Bus", description: "Reliable messaging", icon: Cable },
            { title: "Composable", description: "Build modules", icon: Boxes },
            { title: "Layers", description: "Clear boundaries", icon: Layers },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Build on Lucent</h3>
          <p className="text-purple-100 mb-6">Integrate with your existing stack.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Discuss architecture</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}