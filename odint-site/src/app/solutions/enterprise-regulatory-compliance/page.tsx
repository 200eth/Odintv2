import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { FileText, CheckCircle, Scale, Shield, Calendar, Users } from "lucide-react";

export default function EnterpriseRegulatoryCompliancePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Enterprise Regulatory Compliance & Audit Readiness"
        subtitle="Meet standards and prove controls with confidence"
        imageSrc="https://images.unsplash.com/photo-1454165205744-3b78555e5572?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-blue-900"
        to="to-blue-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Compliance & Audit" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Policies", description: "Codify and attest", icon: FileText },
            { title: "Evidence", description: "Control proofs and reports", icon: CheckCircle },
            { title: "Standards", description: "SOC2, ISO, HIPAA", icon: Scale },
            { title: "Access Controls", description: "Least privilege", icon: Shield },
            { title: "Audit Calendar", description: "Plan and reminders", icon: Calendar },
            { title: "Stakeholders", description: "Owners and reviewers", icon: Users },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Operationalize compliance</h3>
          <p className="text-blue-100 mb-6">Streamline audits with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold">Talk to compliance</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}