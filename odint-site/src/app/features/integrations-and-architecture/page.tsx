import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SafeImage from "@/components/SafeImage";
export const dynamic = "force-static";

export default function IntegrationsAndArchitecturePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Integrations and Architecture"
        subtitle="Open ecosystem integrations and cloud-native multi-tenant architecture that amplify your existing security stack."
        imageSrc="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "Integrations and Architecture" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <SafeImage
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                  alt="Open Ecosystem"
                  width={800}
                  height={600}
                  className="w-full md:w-3/5 h-auto object-cover mx-auto"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Open Ecosystem</h2>
              <p className="text-gray-700 leading-relaxed">
                Use STIX/TAXII and REST APIs to enrich SIEM, SOAR, EDR, and XDR. Export CSVs for bespoke analytics and reporting. Send early warnings to email for fast stakeholder awareness. Keep your tools—LUCENT makes them smarter.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="md:order-last">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <SafeImage
                  src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                  alt="Cloud-Native, Multi-Tenant"
                  width={800}
                  height={600}
                  className="w-full md:w-3/5 h-auto object-cover mx-auto"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Cloud-Native, Multi-Tenant</h2>
              <p className="text-gray-700 leading-relaxed">
                Deploy quickly with minimal setup to realize value fast. Operate secure, isolated accounts within one operational pane. Scale customers, teams, and data sources without complexity. Designed for enterprise SOCs and MSSPs in Malaysia.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Build on Lucent</h3>
          <p className="text-purple-100 mb-6">Integrate with your existing stack.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Discuss architecture</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}
