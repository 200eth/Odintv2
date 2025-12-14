import Link from 'next/link';
export const dynamic = 'force-static';
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  Key, 
  Globe, 
  Users, 
  DollarSign, 
  Lock, 
  UserCheck, 
  Activity, 
  Bug, 
  Search,
  TrendingDown,
  MessageSquare,
  UserX,
  Package,
  Pill,
  Mail,
  Bitcoin,
  Camera
} from 'lucide-react';

const solutions = [
  {
    title: 'Business Continuity & Resilience',
    description: 'Ensure operational continuity during cyber incidents',
    icon: Shield,
    href: '/solutions/business-continuity-resilience',
    color: 'bg-blue-500',
  },
  {
    title: 'Enterprise Regulatory Compliance & Audit Readiness',
    description: 'Maintain compliance with industry regulations',
    icon: AlertTriangle,
    href: '/solutions/enterprise-regulatory-compliance',
    color: 'bg-green-500',
  },
  {
    title: 'Ransomware Preparedness & Leak Site Monitoring',
    description: 'Proactive ransomware protection and monitoring',
    icon: Eye,
    href: '/solutions/ransomware-preparedness',
    color: 'bg-red-500',
  },
  {
    title: 'Dark Web Exposure & Access Broker Sales',
    description: 'Monitor dark web for exposed credentials and data',
    icon: Globe,
    href: '/solutions/dark-web-exposure',
    color: 'bg-purple-500',
  },
  {
    title: 'Phishing & Brand Impersonation',
    description: 'Detect and prevent phishing attacks and brand abuse',
    icon: Mail,
    href: '/solutions/phishing-brand-impersonation',
    color: 'bg-orange-500',
  },
  {
    title: 'Compromised Credentials & Account Takeover',
    description: 'Protect against credential stuffing and account takeover',
    icon: Key,
    href: '/solutions/compromised-credentials',
    color: 'bg-yellow-500',
  },
  {
    title: 'External Attack Surface & Shadow IT',
    description: 'Discover and secure external attack surfaces',
    icon: Search,
    href: '/solutions/external-attack-surface',
    color: 'bg-indigo-500',
  },
  {
    title: 'Supply Chain & Third Party Risk',
    description: 'Assess and monitor third-party security risks',
    icon: Users,
    href: '/solutions/supply-chain-risk',
    color: 'bg-teal-500',
  },
  {
    title: 'Financial Crime & Fraud Prevention',
    description: 'Prevent financial fraud and criminal activities',
    icon: DollarSign,
    href: '/solutions/financial-crime-fraud',
    color: 'bg-emerald-500',
  },
  {
    title: 'Data Leakage & IP Protection',
    description: 'Protect sensitive data and intellectual property',
    icon: Lock,
    href: '/solutions/data-leakage-ip-protection',
    color: 'bg-cyan-500',
  },
  {
    title: 'Executive & VIP Protection',
    description: 'Specialized protection for executives and VIPs',
    icon: UserCheck,
    href: '/solutions/executive-vip-protection',
    color: 'bg-pink-500',
  },
  {
    title: 'DDoS & Service Disruption Early Warning',
    description: 'Early warning system for DDoS and service disruptions',
    icon: Activity,
    href: '/solutions/ddos-service-disruption',
    color: 'bg-rose-500',
  },
  {
    title: 'Vulnerability Prioritization & Patch Intelligence',
    description: 'Intelligent vulnerability management and patching',
    icon: Bug,
    href: '/solutions/vulnerability-prioritization',
    color: 'bg-violet-500',
  },
  {
    title: 'Incident Investigation & Evidence Development',
    description: 'Comprehensive incident investigation capabilities',
    icon: Search,
    href: '/solutions/incident-investigation',
    color: 'bg-amber-500',
  },
  {
    title: 'Misinformation/Disinformation & Brand Reputation',
    description: 'Monitor and combat misinformation about your brand',
    icon: TrendingDown,
    href: '/solutions/misinformation-brand-reputation',
    color: 'bg-lime-500',
  },
  {
    title: 'Insider Access Sales & Employee Impersonation',
    description: 'Detect insider threats and employee impersonation',
    icon: UserX,
    href: '/solutions/insider-access-sales',
    color: 'bg-slate-500',
  },
  {
    title: 'Counterfeit & Marketplace Abuse',
    description: 'Combat counterfeit products and marketplace abuse',
    icon: Package,
    href: '/solutions/counterfeit-marketplace-abuse',
    color: 'bg-zinc-500',
  },
  {
    title: 'Drug Trafficking & Illicit Trade Intelligence',
    description: 'Intelligence on drug trafficking and illicit trade',
    icon: Pill,
    href: '/solutions/drug-trafficking-illicit-trade',
    color: 'bg-stone-500',
  },
  {
    title: 'Wildlife Poaching & Environmental Crime',
    description: 'Monitor environmental crimes and wildlife poaching',
    icon: Globe,
    href: '/solutions/wildlife-poaching-environmental-crime',
    color: 'bg-emerald-600',
  },
  {
    title: 'Business Email Compromise and Procurement Fraud',
    description: 'Protect against BEC and procurement fraud',
    icon: Mail,
    href: '/solutions/business-email-compromise',
    color: 'bg-blue-600',
  },
  {
    title: 'Crypto and Web3 Risk',
    description: 'Manage risks in cryptocurrency and Web3 environments',
    icon: Bitcoin,
    href: '/solutions/crypto-web3-risk',
    color: 'bg-orange-600',
  },
  {
    title: 'Physical Security Threat Signals and Event Safety',
    description: 'Physical security monitoring and event safety',
    icon: Camera,
    href: '/solutions/physical-security-threat-signals',
    color: 'bg-red-600',
  },
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Solutions
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Explore our comprehensive range of cybersecurity solutions designed to address 
              the most critical security challenges facing modern enterprises. From threat intelligence 
              to compliance management, we have the solution for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              const isLarge = index % 8 === 0; // Make every 8th item larger
              
              return (
                <Link
                  key={index}
                  href={solution.href}
                  prefetch={false}
                  className={`group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    isLarge ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`${solution.color} text-white p-3 rounded-xl`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {solution.description}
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
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our team can help you find the perfect combination of solutions for your organization.
          </p>
          <Link
            href="/contact-us"
            prefetch={false}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>
    </div>
  );
}
