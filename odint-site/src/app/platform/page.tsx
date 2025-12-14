export const dynamic = 'force-static';
export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Platform
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the Lucent platform - a comprehensive cybersecurity solution built for enterprise scale and performance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion
            items={[
              { title: 'Platform Overview', content: 'LUCENT unifies CTI, DRP, and EASM into one platform. It continuously collects across the Surface, Deep, and Dark Web, closed forums, social platforms, and messaging channels. GenAI classifies, scores, and prioritizes findings to cut false positives. The result: high-confidence, action-ready intelligence.', iconName: 'Globe' },
              { title: 'Multi-Layer Visibility', content: 'Monitor domain mentions, data leaks, exploit chatter, and access sales across underground networks and social media. Track threat actor activity, malware campaigns, and fraud marketplaces relevant to your organization. Discover exposed assets, weak controls, and expired certificates that attackers can see. Maintain continuous coverage with automated collection and curated templates.', iconName: 'Radar' },
              { title: 'AI-Powered Prioritization', content: 'A GenAI engine filters, classifies, and risk-scores findings according to your context and industry. Results map to MITRE ATT&CK tactics and STIX-based threat vectors for fast comprehension. Analysts can adjust scores as understanding evolves, ensuring adaptive prioritization. Daily AI cyber feeds enrich situational awareness with current incidents, TTPs, malware, and exploited CVEs.', iconName: 'Zap' },
              { title: 'Dashboards and Widgets', content: 'Executive and analyst dashboards highlight trends, urgent incidents, and relevant actors. Widgets surface ransomware waves, active malware families, frequently exploited vulnerabilities, and sector-specific risks. Custom query widgets let teams track topics and sources that matter most. Everything is designed for clarity, speed, and shared understanding.', iconName: 'ListChecks' },
              { title: 'Alerts and Early Warnings', content: 'A configurable Alert Center provides early notifications for compromised credentials, exposed assets, phishing, fraud, and additional scenarios. Tune severity, rules, and frequency to your operating rhythms. Deliver alerts to email and export to downstream systems to align with SOC workflows. Move from awareness to action within minutes.', iconName: 'Bell' },
              { title: 'Full Data Access for Investigations', content: 'Review full raw data and metadata, including images with OCR-extracted text for search. Use entity extraction to quickly pivot across actors, domains, IPs, CVEs, and malware. Slice large datasets with intuitive filters and facets to isolate what matters. Keep investigations evidence-based and reproducible.', iconName: 'Database' },
              { title: 'Actionable Mitigation', content: 'Use a preconfigured recommendation library for common threat types including data leakage, malware, brand abuse, and fraud. Assign recommendations, set due dates, and track completion to ensure closure. Turn intelligence into measurable outcomes with structured, auditable workflows. Maintain a complete trail for post-incident reviews and compliance.', iconName: 'ListChecks' },
              { title: 'Integrations and APIs', content: 'Export IOCs in CSV or via TAXII and integrate with SIEM, SOAR, and big data systems. Use REST APIs to automate flows and enrich existing tools. Push early warnings to email for business stakeholders. Keep your stack and make it smarter with LUCENT as the intelligence backbone.', iconName: 'Network' },
              { title: 'Deployment and Architecture', content: 'Cloud-native and multi-tenant for scale, rapid onboarding, and efficient operations. Typical configuration takes minutes, enabling value in days—not months. Operate securely across multiple customer environments with data isolation. Designed for both enterprise SOCs and MSSPs.', iconName: 'Server' },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
import Accordion from '@/components/Accordion';
