import Image from 'next/image';
import Link from 'next/link';
import BentoGrid from '@/components/BentoGrid';
import { Shield, Radar, Network, Zap, Building } from 'lucide-react';
export const dynamic = 'force-static';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/globe.svg"
            alt=""
            aria-hidden="true"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-gray-900/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Proactive. AI-Driven. Comprehensive.
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed">
            LUCENT is a GenAI-powered external threat intelligence platform that gives Malaysian enterprises and public agencies real-time visibility into threats across the Surface, Deep, and Dark Web. We help you see attacks before they strike, and understand what happened after—down to the who, where, when, and how. Consolidate CTI, DRP, and EASM into one system that prioritizes what matters and guides swift mitigation. Know more, prioritize better, act faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              prefetch={false}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-lg"
            >
              Request Live Demo
            </Link>
            <Link
              href="/about-us"
              prefetch={false}
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-200"
            >
              Baseline Assessment
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why LUCENT</h2>
          </div>
          <BentoGrid
            items={[
              {
                title: 'Context-driven, Malaysia-ready intelligence',
                description:
                  'Aligned to your assets, industry, and risk profile. Multi-layer coverage, GenAI scoring, and MITRE ATT&CK mapping reduce noise and spotlight real risk.',
                icon: Shield,
                variant: 'large',
              },
              {
                title: 'Seamless integrations and workflows',
                description:
                  'Alerting and mitigation workflows accelerate decisions and response. Fits SOCs at scale and teams just starting—day-one operating model fit.',
                icon: Network,
              },
              {
                title: 'Prioritize what matters',
                description:
                  'GenAI scoring and context cut through noise so analysts act on real risk first.',
                icon: Radar,
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What You Get</h2>
          </div>
          <BentoGrid
            items={[
              {
                title: 'Unified visibility',
                description:
                  'Exposed assets, credential leaks, phishing infrastructure, and vulnerabilities—correlated with active threat actor activity.',
                icon: Shield,
                variant: 'large',
              },
              {
                title: 'Data and feeds',
                description:
                  'Raw data, enriched IOCs, and AI-generated feeds with STIX/TAXII for downstream tools.',
                icon: Network,
              },
              {
                title: 'Recommendations and tracking',
                description:
                  'Automated recommendations and process management to track closure across teams.',
                icon: Zap,
              },
            ]}
          />
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Built for Malaysia’s Critical Sectors</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Government, security, and law enforcement</h3>
              <p className="text-sm text-gray-600">Early warnings, clear risk prioritization, and audit-friendly reporting.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                <Network className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Financial institutions and telecommunications</h3>
              <p className="text-sm text-gray-600">Tailored monitoring plans aligned to Malaysian footprint and priorities.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                <Building className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Critical infrastructure and enterprises</h3>
              <p className="text-sm text-gray-600">Scales from single team deployments to MSSP multi-tenant delivery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Outcomes That Matter</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Identify threats 3× faster and streamline mitigation to as few as four clicks.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Reduce fraud by detecting compromised cards and credentials before abuse.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Strengthen operational resilience with early warnings and actionable next steps.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Build trust with transparent intelligence, audit trails, and consistent reporting.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">See how LUCENT protects Malaysian organizations</h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">Request a live demo and baseline assessment.</p>
          <Link
            href="/contact-us"
            prefetch={false}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            Request Demo
          </Link>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Legal and Notes</h2>
          <p className="text-xs text-gray-600">
            Important Notice Features and specifications are subject to change as the platform evolves. Certain functions may be subject to organizational policies or jurisdictional considerations. Contact our team for the most current capabilities and availability. © 2025 Odint Technologies Sdn Bhd.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Summary</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">LUCENT unifies CTI, DRP, and EASM with GenAI for proactive, external threat intelligence.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Modules cover exposed assets, credentials, phishing, vulnerabilities, fraud, actors, IOCs, and ad-hoc investigations.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Dashboards, alerts, recommendations, and integrations turn intelligence into action with audit-ready workflows.</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
              <p className="text-sm text-gray-700">Built to protect Malaysian public sector and enterprises with rapid deployment and measurable outcomes.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
