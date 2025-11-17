import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { GraduationCap, Shield, Users, Server, BookOpen, Lock } from "lucide-react";

export default function EducationResearchPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Education & Research"
        subtitle="Safeguard student data, labs, and research IP"
        imageSrc="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Education & Research" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Student Privacy", description: "Secure identities and records", icon: Users },
            { title: "Research IP", description: "Protect labs and datasets", icon: Shield },
            { title: "Campus IT", description: "Harden infra and devices", icon: Server },
            { title: "Academic Integrity", description: "Detect abuse and tampering", icon: BookOpen },
            { title: "Access Control", description: "Role-based permissions", icon: Lock },
            { title: "Programs", description: "Policy and training", icon: GraduationCap },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Advance secure learning</h3>
          <p className="text-slate-100 mb-6">Protect communities and research outcomes.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}