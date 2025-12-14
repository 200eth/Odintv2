import { Shield, Zap, Lock, Eye, Bell, TrendingUp, Globe, KeyRound, BadgeAlert, Bug, CreditCard, UserSearch, Search, ListChecks } from 'lucide-react';
export const dynamic = 'force-static';
import BentoGrid from '@/components/BentoGrid';

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Lucent Modules
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto">
              External intelligence that turns visibility into action. Discover risk, prioritize with GenAI context, and drive mitigation across your stack.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <BentoGrid
          items={[
            {
              title: 'External Attack Surface Management (EASM)',
              description:
                'Continuously discover and score external-facing assets to expose open ports, vulnerable services, and expired SSL. Track defined and auto-discovered assets. Identify access credentials tied to your estate and prioritize remediation with intelligence-driven scoring.',
              icon: Globe,
              variant: 'large',
            },
            {
              title: 'Compromised Credentials',
              description:
                'Detect leaked emails and passwords across breaches, forums, markets, messaging apps, and info-stealer logs. Flag high-risk exposures for VIPs and critical roles. Stop account takeover before it begins.',
              icon: KeyRound,
            },
            {
              title: 'Phishing Intelligence',
              description:
                'Find impersonating domains, subdomain abuse, and suspicious SSL patterns to identify phishing kits early. Monitor permutations and lookalike domains at scale; accelerate takedown with infrastructure insights.',
              icon: BadgeAlert,
            },
            {
              title: 'Vulnerability Intelligence',
              description:
                'Monitor vulnerabilities tied to your stack—including trending CVEs and exploit trading. Prioritize patching based on exploitation chatter and sector relevance. See zero-day signals as actors market fresh exploits.',
              icon: Bug,
            },
            {
              title: 'Credit Card Fraud Mitigation',
              description:
                'Track underground trading of stolen cards linked to your institution. Use early alerts to cancel cards before monetization. Reduce losses and bolster customer trust.',
              icon: CreditCard,
            },
            {
              title: 'Threat Actor Profiling',
              description:
                'Generate dynamic profiles of actors across forums, social networks, and messaging channels. Review activity trends and extracted entities to anticipate TTPs and adjust defenses.',
              icon: UserSearch,
            },
            {
              title: 'Explore (Ad‑Hoc Intelligence)',
              description:
                'Run targeted queries for actors, domains, IPs, CVEs, exploits, and malware. Add results to your account data lake for correlation and enrichment. Answer new questions in minutes.',
              icon: Search,
            },
            {
              title: 'IOC Management',
              description:
                'Centralize IOCs from commercial and proprietary feeds with rich context. Enrich with actor links, malware families, geographies, and confidence. Export via CSV or TAXII to downstream controls.',
              icon: ListChecks,
            },
          ]}
        />
      </div>

      

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Enhance Your Security Posture?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Explore how Lucent's modules can protect your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
