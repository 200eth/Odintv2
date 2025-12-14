import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SafeImage from "@/components/SafeImage";

export default function TechnologyAndAIPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Technology and AI"
        subtitle="GenAI-powered intelligence, explainable detections, and automation to counter AI-enhanced adversaries with high accuracy and broad coverage."
        imageSrc="https://images.unsplash.com/photo-1532581140115-9f34c71b1a3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Features", href: "/features" }, { label: "Technology and AI" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="text-lg text-gray-700 max-w-4xl">
            LUCENT applies GenAI to sift large volumes of signals, cut false positives, and surface actionable insights. Counter AI‑enhanced adversaries with predictive analytics, behavior deviation detection, and rapid classification. Achieve high accuracy and broad coverage across public and underground sources, translating intelligence into controls.
          </p>
        </div>

        {[
          {
            title: "GenAI Threat Intelligence",
            content:
              "GenAI filters large data volumes, kills false positives, and highlights relevant risks. It assigns threat levels, classifies by vector, and maps to the attack. Daily AI cyber feeds cover global incidents, TTPs, malware, and exploited CVEs. Analysts get concise, contextual summaries ready for action.",
            imageSrc:
              "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: false,
          },
          {
            title: "Facing AI-Enhanced Adversaries",
            content:
              "Attackers increasingly use AI for ransomware, social engineering, deepfakes, and exploit creation. LUCENT counters with predictive analytics, behavior deviation detection, and rapid classification. Stay informed with intelligence on actor TTPs and evolving tradecraft. Protect teams with evidence-backed, explainable insights.",
            imageSrc:
              "https://images.unsplash.com/photo-1605902711622-cfb43c44367f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: true,
          },
          {
            title: "Accuracy and Coverage",
            content:
              "GenAI-enhanced identification delivers high-accuracy findings and fewer false alarms. Coverage spans restricted underground communities, not just public sources. Corroboration with partner feeds improves confidence. Intelligence translates into controls through IOC export and API integrations.",
            imageSrc:
              "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: false,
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
          <h3 className="text-2xl font-bold mb-3">See Lucent AI in action</h3>
          <p className="text-purple-100 mb-6">Explore detections and workflows.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Request demo</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}
export const dynamic = "force-static";
