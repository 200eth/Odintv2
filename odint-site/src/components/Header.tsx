'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleDropdownClick = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleMouseEnter = (dropdown: string) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const handleLinkClick = () => {
    setActiveDropdown(null);
  };

  const featuresItems = [
    { title: 'Digital Risk Protection', href: '/features/digital-risk-protection' },
    { title: 'MSSP Partnerships', href: '/features/mssps-and-partners' },
    { title: 'AI Technology', href: '/features/technology-and-ai' },
    { title: 'System Integration', href: '/features/integrations-and-architecture' },
    { title: 'SOC Workflows', href: '/features/soc-workflows' },
  ];

  const solutionsItems = [
    { title: 'Business Continuity', href: '/solutions/business-continuity-resilience' },
    { title: 'Regulatory Compliance', href: '/solutions/enterprise-regulatory-compliance' },
    { title: 'Ransomware Defense', href: '/solutions/ransomware-preparedness' },
    { title: 'Dark Web Monitoring', href: '/solutions/dark-web-exposure' },
    { title: 'Brand Protection', href: '/solutions/phishing-brand-impersonation' },
    { title: 'Credential Security', href: '/solutions/compromised-credentials' },
    { title: 'Attack Surface Management', href: '/solutions/external-attack-surface' },
    { title: 'Supply Chain Security', href: '/solutions/supply-chain-risk' },
    { title: 'Financial Fraud Prevention', href: '/solutions/financial-crime-fraud' },
    { title: 'Data Protection', href: '/solutions/data-leakage-ip-protection' },
    { title: 'Executive Protection', href: '/solutions/executive-vip-protection' },
    { title: 'DDoS Protection', href: '/solutions/ddos-service-disruption' },
    { title: 'Vulnerability Management', href: '/solutions/vulnerability-prioritization' },
    { title: 'Incident Response', href: '/solutions/incident-investigation' },
    { title: 'Brand Reputation Defense', href: '/solutions/misinformation-brand-reputation' },
    { title: 'Insider Threat Detection', href: '/solutions/insider-access-sales' },
    { title: 'Marketplace Security', href: '/solutions/counterfeit-marketplace-abuse' },
    { title: 'Illicit Trade Intelligence', href: '/solutions/drug-trafficking-illicit-trade' },
    { title: 'Environmental Crime Intel', href: '/solutions/wildlife-poaching-environmental-crime' },
    { title: 'Email Security', href: '/solutions/business-email-compromise' },
    { title: 'Crypto Risk Assessment', href: '/solutions/crypto-web3-risk' },
    { title: 'Physical Security Intel', href: '/solutions/physical-security-threat-signals' },
  ];

  const industriesItems = [
    { title: 'Financial Services', href: '/industries/financial-services' },
    { title: 'Telecommunications', href: '/industries/telecommunications' },
    { title: 'Government Sector', href: '/industries/government-public-sector' },
    { title: 'Law Enforcement', href: '/industries/law-enforcement-security-agencies' },
    { title: 'Healthcare', href: '/industries/healthcare' },
    { title: 'Supply Chain', href: '/industries/logistics-supply-chain' },
    { title: 'Energy Sector', href: '/industries/energy-utilities' },
    { title: 'Manufacturing', href: '/industries/manufacturing' },
    { title: 'Retail', href: '/industries/retail-ecommerce' },
    { title: 'Education', href: '/industries/education-research' },
    { title: 'Insurance', href: '/industries/insurance' },
    { title: 'Other Industries', href: '/industries/other-industries' },
  ];

  // DropdownMenu is no longer used; inline menus with group-hover instead

  return (
    <header className={`bg-white sticky top-0 z-50 backdrop-blur-sm transition-all duration-300 ${isScrolled ? 'shadow-lg border-b border-gray-200 bg-white/98' : 'shadow-sm border-b border-gray-100 bg-white/95'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-4 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <div className="leading-tight">
              <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Lucent</h1>
              <p className="text-xs text-gray-500 font-medium">by Odint Technologies</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6" ref={dropdownRef}>
            <Link href="/platform" className="text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105">
              Platform
            </Link>
            <Link href="/modules" className="text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105">
              Modules
            </Link>
            
            {/* Features Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('features')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => handleDropdownClick('features')}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg px-2 py-1"
              >
                <span>Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'features' ? 'rotate-180' : ''} group-hover:text-blue-600`} />
              </button>
              <div className={`absolute top-full left-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 transition-all duration-200 ${activeDropdown === 'features' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                {featuresItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 rounded-lg mx-2 group/item focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                  >
                    <span className="group-hover/item:translate-x-1 transition-transform duration-200 inline-block">{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('solutions')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => handleDropdownClick('solutions')}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg px-2 py-1"
              >
                <span>Solutions</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'solutions' ? 'rotate-180' : ''} group-hover:text-blue-600`} />
              </button>
              <div className={`absolute top-full left-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 transition-all duration-200 ${activeDropdown === 'solutions' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                {solutionsItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 rounded-lg mx-2 group/item focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <span className="group-hover/item:translate-x-1 transition-transform duration-200 inline-block">{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Industries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('industries')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => handleDropdownClick('industries')}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg px-2 py-1"
              >
                <span>Industries</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'industries' ? 'rotate-180' : ''} group-hover:text-blue-600`} />
              </button>
              <div className={`absolute top-full left-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 transition-all duration-200 ${activeDropdown === 'industries' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                {industriesItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 rounded-lg mx-2 group/item focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <span className="group-hover/item:translate-x-1 transition-transform duration-200 inline-block">{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/getting-started" className="text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105">
              Getting Started
            </Link>
            <Link href="/resources" className="text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105">
              Resources
            </Link>
            <Link href="/about-us" className="text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105">
              About Us
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/contact-us" className="text-gray-600 hover:text-blue-600 font-bold transition-all duration-200 hover:scale-105">
              Contact Us
            </Link>
            <Link href="/careers" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2.5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold shadow-sm hover:shadow-md hover:scale-105">
              Careers
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-gray-100 transition-all duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;