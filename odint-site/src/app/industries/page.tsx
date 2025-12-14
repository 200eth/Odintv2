import Link from 'next/link';
export const dynamic = 'force-static';
import { 
  Building2, 
  Wifi, 
  Landmark, 
  Shield, 
  Heart, 
  Truck, 
  Zap, 
  Factory, 
  ShoppingCart, 
  GraduationCap, 
  Umbrella,
  Briefcase
} from 'lucide-react';

const industries = [
  {
    title: 'Financial Services',
    description: 'Banking, insurance, and investment security solutions',
    icon: Building2,
    href: '/industries/financial-services',
    color: 'bg-blue-500',
  },
  {
    title: 'Telecommunications',
    description: 'Network infrastructure and communication security',
    icon: Wifi,
    href: '/industries/telecommunications',
    color: 'bg-green-500',
  },
  {
    title: 'Government & Public Sector',
    description: 'Public sector and government agency protection',
    icon: Landmark,
    href: '/industries/government-public-sector',
    color: 'bg-purple-500',
  },
  {
    title: 'Law Enforcement & Security Agencies',
    description: 'Specialized security for law enforcement agencies',
    icon: Shield,
    href: '/industries/law-enforcement-security-agencies',
    color: 'bg-red-500',
  },
  {
    title: 'Healthcare',
    description: 'Healthcare data protection and compliance',
    icon: Heart,
    href: '/industries/healthcare',
    color: 'bg-pink-500',
  },
  {
    title: 'Logistics & Supply Chain',
    description: 'Supply chain security and logistics protection',
    icon: Truck,
    href: '/industries/logistics-supply-chain',
    color: 'bg-orange-500',
  },
  {
    title: 'Energy & Utilities',
    description: 'Critical infrastructure and energy sector security',
    icon: Zap,
    href: '/industries/energy-utilities',
    color: 'bg-yellow-500',
  },
  {
    title: 'Manufacturing',
    description: 'Industrial and manufacturing cybersecurity',
    icon: Factory,
    href: '/industries/manufacturing',
    color: 'bg-indigo-500',
  },
  {
    title: 'Retail & eCommerce',
    description: 'Retail and e-commerce platform security',
    icon: ShoppingCart,
    href: '/industries/retail-ecommerce',
    color: 'bg-teal-500',
  },
  {
    title: 'Education & Research',
    description: 'Educational institution and research facility protection',
    icon: GraduationCap,
    href: '/industries/education-research',
    color: 'bg-cyan-500',
  },
  {
    title: 'Insurance',
    description: 'Insurance industry cybersecurity and fraud prevention',
    icon: Umbrella,
    href: '/industries/insurance',
    color: 'bg-emerald-500',
  },
  {
    title: 'Other Industries',
    description: 'Customized solutions for specialized industry needs',
    icon: Briefcase,
    href: '/industries/other-industries',
    color: 'bg-slate-500',
  },
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Industries
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Lucent provides tailored cybersecurity solutions for organizations across all industries. 
              From financial services to healthcare, we understand the unique challenges each sector faces 
              and provide specialized protection.
            </p>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              const isLarge = index % 6 === 0; // Make every 6th item larger
              
              return (
                <Link
                  key={index}
                  href={industry.href}
                  prefetch={false}
                  className={`group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    isLarge ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`${industry.color} text-white p-3 rounded-xl`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {industry.description}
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
            Need Industry-Specific Solutions?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our experts can help you implement cybersecurity solutions tailored to your industry's specific needs.
          </p>
          <Link
            href="/contact-us"
            prefetch={false}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Speak with an Expert
          </Link>
        </div>
      </section>
    </div>
  );
}
