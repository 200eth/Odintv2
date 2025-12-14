import Link from 'next/link';
export const dynamic = 'force-static';
import { Shield, Brain, Zap, Users, Cog, Workflow } from 'lucide-react';

const features = [
  {
    title: 'Digital Risk Protection',
    description: 'Comprehensive digital risk monitoring and protection across all digital assets',
    icon: Shield,
    href: '/features/digital-risk-protection',
    color: 'bg-blue-500',
  },
  {
    title: 'MSSPs and Partners',
    description: 'Enhanced capabilities for managed security service providers and partners',
    icon: Users,
    href: '/features/mssps-and-partners',
    color: 'bg-green-500',
  },
  {
    title: 'Technology and AI',
    description: 'Advanced AI-powered threat detection and response capabilities',
    icon: Brain,
    href: '/features/technology-and-ai',
    color: 'bg-purple-500',
  },
  {
    title: 'Integrations and Architecture',
    description: 'Seamless integration with existing security infrastructure',
    icon: Cog,
    href: '/features/integrations-and-architecture',
    color: 'bg-orange-500',
  },
  {
    title: 'SOC Workflows',
    description: 'Optimized security operations center workflows and processes',
    icon: Workflow,
    href: '/features/soc-workflows',
    color: 'bg-red-500',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Features
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the comprehensive features that make Lucent the leading choice for enterprise cybersecurity.
              From AI-powered threat detection to seamless integrations, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  href={feature.href}
                  prefetch={false}
                  className={`group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    index === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${feature.color} text-white p-3 rounded-xl`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Explore Our Features?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact our team to learn how Lucent's features can protect your organization.
          </p>
          <Link
            href="/contact-us"
            prefetch={false}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
