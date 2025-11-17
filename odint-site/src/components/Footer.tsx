import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Lucent</h3>
                <p className="text-sm text-gray-400">by Odint Technologies</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Lucent provides comprehensive cybersecurity solutions for modern enterprises, 
              offering advanced threat intelligence and digital risk protection.
            </p>
            <p className="text-gray-400 text-sm">
              © 2025 Odint Technologies Sdn Bhd. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/platform" className="text-gray-300 hover:text-white transition-colors duration-150">Platform</Link></li>
              <li><Link href="/modules" className="text-gray-300 hover:text-white transition-colors duration-150">Modules</Link></li>
              <li><Link href="/features" className="text-gray-300 hover:text-white transition-colors duration-150">Features</Link></li>
              <li><Link href="/solutions" className="text-gray-300 hover:text-white transition-colors duration-150">Solutions</Link></li>
              <li><Link href="/industries" className="text-gray-300 hover:text-white transition-colors duration-150">Industries</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about-us" className="text-gray-300 hover:text-white transition-colors duration-150">About Us</Link></li>
              <li><Link href="/careers" className="text-gray-300 hover:text-white transition-colors duration-150">Careers</Link></li>
              <li><Link href="/contact-us" className="text-gray-300 hover:text-white transition-colors duration-150">Contact Us</Link></li>
              <li><Link href="/resources" className="text-gray-300 hover:text-white transition-colors duration-150">Resources</Link></li>
              <li><Link href="/getting-started" className="text-gray-300 hover:text-white transition-colors duration-150">Getting Started</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <Link href="/legal" className="text-gray-400 hover:text-white text-sm transition-colors duration-150">Legal</Link>
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white text-sm transition-colors duration-150">Privacy Policy</Link>
          </div>
          <div className="text-gray-400 text-sm">
            Built with enterprise-grade security and compliance
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;