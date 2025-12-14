import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SafeImage from "@/components/SafeImage";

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
        <div className="mb-10">
          <p className="text-lg text-gray-700 max-w-4xl">
            Proactively protect brand, people, and data across open and hidden channels with persistent surveillance,
            early threat identification, and guided response. LUCENT integrates CTI and EASM to operationalize DRP end-to-end.
          </p>
        </div>

        {[
          {
            title: "DRP Overview",
            content:
              "DRP anticipates external risks to brand, people, and data across open and hidden channels. It combines persistent surveillance, early threat identification, and guided response. LUCENT operationalizes DRP with integrated CTI and EASM for end-to-end coverage. Reduce surprise and improve resilience.",
            imageSrc:
              "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: false,
          },
          {
            title: "DRP Implementation Framework",
            content:
              "Phase 1: Collect signals across web, social, and underground sources tied to your brand and assets. Phase 2: Assess and classify threats by severity and impact. Phase 3: Communicate concise, actionable reports to decision-makers. Phase 4: Maintain continuous surveillance with iterative improvements.",
            imageSrc:
              "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: true,
          },
          {
            title: "Strategic DRP Applications",
            content:
              "Monitor ransomware ecosystems and leak sites for early indicators and IOCs. Detect domain/IP spoofing, fake apps, and brand abuse for quick takedowns. Track credential harvesting, data auctions, and supply chain exposure. Protect executives and high-risk roles with targeted monitoring.",
            imageSrc:
              "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: false,
          },
          {
            title: "DRP with LUCENT",
            content:
              "Receive GenAI-evaluated severity to focus on urgent actions. Use built-in recommendations and process tracking to ensure closure. Combine DRP outcomes with EASM and CTI to strengthen defenses. Turn digital risk insights into measurable, cross-team improvements.",
            imageSrc:
              "https://images.unsplash.com/photo-1526378722484-b03b65c1d15a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: true,
          },
        ].map((section, idx) => (
          <div key={idx} className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className={section.reverse ? "md:order-last" : ""}>
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  <SafeImage
                    src={section.imageSrc}
                    alt={section.title}
                    width={800}
                    height={600}
                    className="w-full md:w-3/5 h-auto object-cover mx-auto"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed">{section.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Ready to reduce external risk?</h3>
          <p className="text-purple-100 mb-6">See how Lucent protects brands and identities beyond your perimeter.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  );
}
