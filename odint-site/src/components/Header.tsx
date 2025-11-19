'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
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

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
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
    { title: 'MSSPs and Partners', href: '/features/mssps-and-partners' },
    { title: 'Technology and AI', href: '/features/technology-and-ai' },
    { title: 'Integrations and Architecture', href: '/features/integrations-and-architecture' },
    { title: 'SOC Workflows', href: '/features/soc-workflows' },
  ];

  const solutionsItems = [
    { title: 'Business Continuity & Resilience', href: '/solutions/business-continuity-resilience' },
    { title: 'Enterprise Regulatory Compliance & Audit Readiness', href: '/solutions/enterprise-regulatory-compliance' },
    { title: 'Ransomware Preparedness & Leak Site Monitoring', href: '/solutions/ransomware-preparedness' },
    { title: 'Dark Web Exposure & Access Broker Sales', href: '/solutions/dark-web-exposure' },
    { title: 'Phishing & Brand Impersonation', href: '/solutions/phishing-brand-impersonation' },
    { title: 'Compromised Credentials & Account Takeover', href: '/solutions/compromised-credentials' },
    { title: 'External Attack Surface & Shadow IT', href: '/solutions/external-attack-surface' },
    { title: 'Supply Chain & Third Party Risk', href: '/solutions/supply-chain-risk' },
    { title: 'Financial Crime & Fraud Prevention', href: '/solutions/financial-crime-fraud' },
    { title: 'Data Leakage & IP Protection', href: '/solutions/data-leakage-ip-protection' },
    { title: 'Executive & VIP Protection', href: '/solutions/executive-vip-protection' },
    { title: 'DDoS & Service Disruption Early Warning', href: '/solutions/ddos-service-disruption' },
    { title: 'Vulnerability Prioritization & Patch Intelligence', href: '/solutions/vulnerability-prioritization' },
    { title: 'Incident Investigation & Evidence Development', href: '/solutions/incident-investigation' },
    { title: 'Misinformation/Disinformation & Brand Reputation', href: '/solutions/misinformation-brand-reputation' },
    { title: 'Insider Access Sales & Employee Impersonation', href: '/solutions/insider-access-sales' },
    { title: 'Counterfeit & Marketplace Abuse', href: '/solutions/counterfeit-marketplace-abuse' },
    { title: 'Drug Trafficking & Illicit Trade Intelligence', href: '/solutions/drug-trafficking-illicit-trade' },
    { title: 'Wildlife Poaching & Environmental Crime', href: '/solutions/wildlife-poaching-environmental-crime' },
    { title: 'Business Email Compromise and Procurement Fraud', href: '/solutions/business-email-compromise' },
    { title: 'Crypto and Web3 Risk', href: '/solutions/crypto-web3-risk' },
    { title: 'Physical Security Threat Signals and Event Safety', href: '/solutions/physical-security-threat-signals' },
  ];

  const industriesItems = [
    { title: 'Financial Services', href: '/industries/financial-services' },
    { title: 'Telecommunications', href: '/industries/telecommunications' },
    { title: 'Government & Public Sector', href: '/industries/government-public-sector' },
    { title: 'Law Enforcement & Security Agencies', href: '/industries/law-enforcement-security-agencies' },
    { title: 'Healthcare', href: '/industries/healthcare' },
    { title: 'Logistics & Supply Chain', href: '/industries/logistics-supply-chain' },
    { title: 'Energy & Utilities', href: '/industries/energy-utilities' },
    { title: 'Manufacturing', href: '/industries/manufacturing' },
    { title: 'Retail & eCommerce', href: '/industries/retail-ecommerce' },
    { title: 'Education & Research', href: '/industries/education-research' },
    { title: 'Insurance', href: '/industries/insurance' },
    { title: 'Other Industries', href: '/industries/other-industries' },
  ];

  // DropdownMenu is no longer used; inline menus with group-hover instead

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Lucent</h1>
              <p className="text-xs text-gray-500">by Odint Technologies</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8" ref={dropdownRef}>
            <Link href="/platform" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150">
              Platform
            </Link>
            <Link href="/modules" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150">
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
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150"
              >
                <span>Features</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'features' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 transition-all duration-200 ${activeDropdown === 'features' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                {featuresItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-150"
                  >
                    {item.title}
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
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150"
              >
                <span>Solutions</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 transition-all duration-200 ${activeDropdown === 'solutions' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                {solutionsItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-150"
                  >
                    {item.title}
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
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150"
              >
                <span>Industries</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 transition-all duration-200 ${activeDropdown === 'industries' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                {industriesItems.map((item, index) => (
                  <Link prefetch={false}
                    key={index}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-150"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/getting-started" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150">
              Getting Started
            </Link>
            <Link href="/resources" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150">
              Resources
            </Link>
            <Link href="/about-us" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150">
              About Us
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/contact-us" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-150">
              Contact Us
            </Link>
            <Link href="/careers" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-150 font-medium">
              Careers
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-blue-600">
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