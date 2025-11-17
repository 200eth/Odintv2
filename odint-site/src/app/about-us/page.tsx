import { Users, Trophy, Globe, Shield, Heart, Target } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Odint Technologies
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Leading the future of cybersecurity with innovative solutions and unwavering commitment to digital protection
            </p>
          </div>
        </div>
      </div>

      {/* Company Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2018, Odint Technologies emerged from a vision to democratize enterprise-grade cybersecurity. 
              We recognized that traditional security solutions were often too complex, expensive, or inaccessible for 
              many organizations that desperately needed protection.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our journey began with a small team of cybersecurity experts who believed that security should be 
              proactive, intelligent, and accessible to all. Today, we serve thousands of organizations worldwide, 
              from startups to Fortune 500 companies, helping them navigate the complex landscape of digital threats.
            </p>
            <p className="text-lg text-gray-600">
              Through our flagship product, Lucent, we've built a comprehensive cybersecurity platform that 
              combines cutting-edge technology with practical usability, ensuring that organizations can focus on 
              their core business while we handle their security needs.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Team Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">2,500+</div>
                <div className="text-gray-600">Enterprise Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <div className="text-gray-600">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
                <div className="text-gray-600">Uptime SLA</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything we do is guided by our core mission and values that drive innovation and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Security First</h3>
              <p className="text-gray-600">
                We believe that security should never be compromised. Every decision we make prioritizes 
                the protection and privacy of our customers' data.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Customer Centric</h3>
              <p className="text-gray-600">
                Our customers are at the heart of everything we do. We listen, learn, and adapt to ensure 
                our solutions meet their evolving needs.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation Driven</h3>
              <p className="text-gray-600">
                We continuously push the boundaries of what's possible in cybersecurity, investing in 
                research and development to stay ahead of threats.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-600">
                We operate with complete transparency and honesty. Trust is the foundation of our 
                relationships with customers, partners, and employees.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in everything we do, from product development to customer 
                service, ensuring the highest quality standards.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                <Globe className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Global Impact</h3>
              <p className="text-gray-600">
                We believe in making the digital world safer for everyone, regardless of size, location, 
                or resources. Security is a universal right.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Leadership Team
          </h2>
          <p className="text-xl text-gray-600">
            Meet the experienced professionals leading Odint Technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Sarah Chen</h3>
            <p className="text-blue-600 font-medium mb-3">Chief Executive Officer</p>
            <p className="text-gray-600 text-sm">
              15+ years in cybersecurity leadership, former VP of Security at Microsoft
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Marcus Rodriguez</h3>
            <p className="text-blue-600 font-medium mb-3">Chief Technology Officer</p>
            <p className="text-gray-600 text-sm">
              Former Chief Security Architect at Google, expert in AI-driven security
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Dr. Emily Watson</h3>
            <p className="text-blue-600 font-medium mb-3">Chief Security Officer</p>
            <p className="text-gray-600 text-sm">
              PhD in Cybersecurity, former NSA cybersecurity specialist
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">David Kim</h3>
            <p className="text-blue-600 font-medium mb-3">Chief Operating Officer</p>
            <p className="text-gray-600 text-sm">
              20+ years in enterprise software operations, former COO at Salesforce
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Lisa Thompson</h3>
            <p className="text-blue-600 font-medium mb-3">Chief Marketing Officer</p>
            <p className="text-gray-600 text-sm">
              Former VP Marketing at CrowdStrike, cybersecurity marketing veteran
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Robert Johnson</h3>
            <p className="text-blue-600 font-medium mb-3">Chief Financial Officer</p>
            <p className="text-gray-600 text-sm">
              Former CFO at Palo Alto Networks, financial strategy expert
            </p>
          </div>
        </div>
      </div>

      {/* Awards & Recognition */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600">
              Industry recognition for our commitment to excellence in cybersecurity
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4"></div>
              <h4 className="font-semibold text-gray-900 mb-2">Best Cybersecurity Platform 2024</h4>
              <p className="text-sm text-gray-600">Cybersecurity Excellence Awards</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4"></div>
              <h4 className="font-semibold text-gray-900 mb-2">Innovation in Security</h4>
              <p className="text-sm text-gray-600">RSA Conference 2024</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4"></div>
              <h4 className="font-semibold text-gray-900 mb-2">Top 100 Cybersecurity Companies</h4>
              <p className="text-sm text-gray-600">Cybersecurity Ventures 2024</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4"></div>
              <h4 className="font-semibold text-gray-900 mb-2">Customer Choice Award</h4>
              <p className="text-sm text-gray-600">Gartner Peer Insights 2024</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join Our Mission
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Be part of the team that's making the digital world safer for everyone
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              View Careers
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}