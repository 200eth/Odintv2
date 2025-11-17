import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Brain, Cpu, Shield, Zap, Cog, LineChart } from "lucide-react";

export default function TechnologyAndAIPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Technology and AI"
        subtitle="AI-native detections, analytics, and automation"
        imageSrc="https://images.unsplash.com/photo-1532581140115-9f34c71b1a3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "Technology and AI" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "AI Detections", description: "LLM-assisted signal triage", icon: Brain },
            { title: "Automation", description: "Playbooks and actions", icon: Zap },
            { title: "Core Platform", description: "Hardened runtime", icon: Shield },
            { title: "Observability", description: "Metrics and tracing", icon: LineChart },
            { title: "Integrations", description: "Adapters and SDKs", icon: Cog },
            { title: "Compute", description: "Efficient pipelines", icon: Cpu },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">See Lucent AI in action</h3>
          <p className="text-purple-100 mb-6">Explore detections and workflows.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Request demo</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}