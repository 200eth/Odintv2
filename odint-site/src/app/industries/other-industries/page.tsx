import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Briefcase, Shield, Users, Activity, Lock, Globe } from "lucide-react";

export default function OtherIndustriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Other Industries"
        subtitle="Apply Lucent’s security across diverse sectors"
        imageSrc="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Other Industries" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Programs", description: "Policy and enablement", icon: Briefcase },
            { title: "Identity", description: "Access and governance", icon: Lock },
            { title: "Operations", description: "Monitoring and analytics", icon: Activity },
            { title: "People", description: "Awareness and training", icon: Users },
            { title: "Protection", description: "Controls and baselines", icon: Shield },
            { title: "Global", description: "Distributed deployments", icon: Globe },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Bring Lucent to your sector</h3>
          <p className="text-slate-100 mb-6">Adapt the platform to your context.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}