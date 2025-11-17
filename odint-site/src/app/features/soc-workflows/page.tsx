import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Workflow, Bell, Shield, Search, FileText, Users } from "lucide-react";

export default function SOCWorkflowsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="SOC Workflows"
        subtitle="Orchestrate triage, investigation, and response"
        imageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "SOC Workflows" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Alert Triage", description: "Prioritize and route", icon: Bell },
            { title: "Playbooks", description: "Repeatable steps", icon: Workflow },
            { title: "Case Management", description: "Evidence and notes", icon: FileText },
            { title: "Investigation", description: "Pivot across indicators", icon: Search },
            { title: "Collaboration", description: "Hand-offs and approvals", icon: Users },
            { title: "Response", description: "Contain and remediate", icon: Shield },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Accelerate SOC outcomes</h3>
          <p className="text-purple-100 mb-6">Operationalize best practices with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Schedule demo</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}