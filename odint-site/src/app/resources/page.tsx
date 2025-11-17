import { FileText, Download, BookOpen, Video, Headphones, Calendar, Users, Award } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Resources
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Access comprehensive resources to help you maximize your cybersecurity investment
            </p>
          </div>
        </div>
      </div>

      {/* Resource Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Whitepapers</h3>
            <p className="text-gray-600 mb-4">
              In-depth research and analysis on cybersecurity trends and best practices.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              Browse Whitepapers
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Case Studies</h3>
            <p className="text-gray-600 mb-4">
              Real-world examples of how organizations improved their security with Lucent.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View Case Studies
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-4">
              <Video className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Webinars</h3>
            <p className="text-gray-600 mb-4">
              Live and recorded sessions with cybersecurity experts and industry leaders.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              Watch Webinars
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mx-auto mb-4">
              <Download className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Downloads</h3>
            <p className="text-gray-600 mb-4">
              Tools, templates, and resources to support your cybersecurity initiatives.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View Downloads
            </button>
          </div>
        </div>
      </div>

      {/* Featured Resources */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Resources
            </h2>
            <p className="text-xl text-gray-600">
              Discover our most popular and impactful resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
              <div className="bg-blue-600 h-2"></div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <FileText className="w-4 h-4 mr-2" />
                  Whitepaper
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  2025 Cybersecurity Threat Landscape
                </h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive analysis of emerging threats and security challenges organizations face in 2025.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">15 min read</span>
                  <button className="text-blue-600 font-semibold hover:text-blue-700">
                    Read Now
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
              <div className="bg-green-600 h-2"></div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Case Study
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Financial Services Security Transformation
                </h3>
                <p className="text-gray-600 mb-4">
                  How a major bank reduced security incidents by 80% using Lucent's comprehensive platform.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">10 min read</span>
                  <button className="text-blue-600 font-semibold hover:text-blue-700">
                    Read Now
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
              <div className="bg-purple-600 h-2"></div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Video className="w-4 h-4 mr-2" />
                  Webinar
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Zero Trust Architecture Implementation
                </h3>
                <p className="text-gray-600 mb-4">
                  Expert panel discussion on implementing zero trust principles in enterprise environments.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">45 min watch</span>
                  <button className="text-blue-600 font-semibold hover:text-blue-700">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Training & Certification */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Training & Certification
          </h2>
          <p className="text-xl text-gray-600">
            Enhance your team's cybersecurity expertise with our training programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Administrator Training</h3>
            <p className="text-gray-600 mb-4">
              Comprehensive training for system administrators and security teams.
            </p>
            <ul className="text-sm text-gray-600 space-y-2 mb-6 text-left">
              <li>• Platform configuration</li>
              <li>• User management</li>
              <li>• Security policies</li>
              <li>• Troubleshooting</li>
            </ul>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Enroll Now
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">User Certification</h3>
            <p className="text-gray-600 mb-4">
              Certification program for end users to maximize platform utilization.
            </p>
            <ul className="text-sm text-gray-600 space-y-2 mb-6 text-left">
              <li>• Platform navigation</li>
              <li>• Security awareness</li>
              <li>• Best practices</li>
              <li>• Compliance requirements</li>
            </ul>
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors">
              Get Certified
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4">
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Custom Training</h3>
            <p className="text-gray-600 mb-4">
              Tailored training programs for your organization's specific needs.
            </p>
            <ul className="text-sm text-gray-600 space-y-2 mb-6 text-left">
              <li>• Customized curriculum</li>
              <li>• On-site delivery</li>
              <li>• Role-specific content</li>
              <li>• Flexible scheduling</li>
            </ul>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
              Request Quote
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter for the latest cybersecurity insights and resources
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}