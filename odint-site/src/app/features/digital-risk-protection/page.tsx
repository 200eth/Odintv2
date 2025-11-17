import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { Shield, Search, Eye, AlertTriangle, Link as LinkIcon, Globe } from "lucide-react";

export default function DigitalRiskProtectionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Digital Risk Protection"
        subtitle="Monitor external threats, exposures, and brand risks"
        imageSrc="https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Features", href: "/features" },
            { label: "Digital Risk Protection" },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Overview</h2>
          <p className="text-lg text-gray-600">Discover and mitigate external risk signals across dark web, social, and open sources.</p>
        </div>

        <BentoGrid
          items={[
            { title: "Threat Intelligence", description: "Signals from leak sites and forums", icon: AlertTriangle },
            { title: "Brand Monitoring", description: "Impersonation detection across channels", icon: Shield },
            { title: "Phishing Detection", description: "Domains and campaigns targeting employees", icon: Eye },
            { title: "Credential Exposure", description: "Stolen accounts and access broker listings", icon: LinkIcon },
            { title: "Open Source Monitoring", description: "External attack surface discovery", icon: Globe, variant: "large" },
            { title: "Search & Investigations", description: "Pivot across entities and indicators", icon: Search },
          ]}
        />
      </div>

      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Ready to reduce external risk?</h3>
          <p className="text-purple-100 mb-6">See how Lucent protects brands and identities beyond your perimeter.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  );
}