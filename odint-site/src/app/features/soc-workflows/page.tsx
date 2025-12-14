import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SafeImage from "@/components/SafeImage";
export const dynamic = "force-static";

export default function SOCWorkflowsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="SOC Workflows"
        subtitle="Investigation, alerting, and mitigation workflows that turn intelligence into action with audit-ready evidence."
        imageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "SOC Workflows" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <SafeImage
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                  alt="Investigation and Evidence"
                  width={800}
                  height={600}
                  className="w-full md:w-3/5 h-auto object-cover mx-auto"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Investigation and Evidence</h2>
              <p className="text-gray-700 leading-relaxed">
                Access raw posts, images with OCR text, and full metadata context. Use entity extraction and facets to pivot and narrow quickly. Group findings into cases and add investigator insights. Build defensible narratives grounded in verifiable sources.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="md:order-last">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <SafeImage
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                  alt="Alerting and Triage"
                  width={800}
                  height={600}
                  className="w-full md:w-3/5 h-auto object-cover mx-auto"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Alerting and Triage</h2>
              <p className="text-gray-700 leading-relaxed">
                Receive pre-defined alerts for exposed assets, compromised credentials, phishing, and more. Tune rules and severity to match your playbooks. Convert alerts into tasks with due dates and owners. Measure throughput and closure with dashboard visibility.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <SafeImage
                  src="https://images.unsplash.com/photo-1454165205744-3b78555e5572?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                  alt="Mitigation and Follow-Through"
                  width={800}
                  height={600}
                  className="w-full md:w-3/5 h-auto object-cover mx-auto"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Mitigation and Follow-Through</h2>
              <p className="text-gray-700 leading-relaxed">
                Apply recommended actions tailored to scenario types. Track completion across teams and incidents for accountability. Export IOCs to block infrastructure and detect recurrence. Learn from each incident to harden controls over time.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Accelerate SOC outcomes</h3>
          <p className="text-purple-100 mb-6">Operationalize best practices with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Schedule demo</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}
