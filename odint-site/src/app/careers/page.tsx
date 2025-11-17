import { Briefcase, Users, Trophy, TrendingUp, MapPin, Clock, DollarSign, Star } from 'lucide-react';

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Careers at Odint
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Join our mission to make the digital world safer through innovative cybersecurity solutions
            </p>
          </div>
        </div>
      </div>

      {/* Why Odint */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Work at Odint?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're building more than just a company – we're creating a movement to protect the digital future
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4">
              <Trophy className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Award-Winning Culture</h3>
            <p className="text-gray-600">
              Recognized as one of the best places to work in cybersecurity with industry-leading benefits
            </p>
          </div>

          <div className="text-center p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Rapid Growth</h3>
            <p className="text-gray-600">
              Join a fast-growing company with endless opportunities for career advancement and skill development
            </p>
          </div>

          <div className="text-center p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Global Impact</h3>
            <p className="text-gray-600">
              Work on products that protect millions of users worldwide from cyber threats and attacks
            </p>
          </div>

          <div className="text-center p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mx-auto mb-4">
              <Star className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Cutting-Edge Technology</h3>
            <p className="text-gray-600">
              Work with the latest technologies in AI, machine learning, and cybersecurity innovation
            </p>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Benefits & Perks
            </h2>
            <p className="text-xl text-gray-600">
              We take care of our team so they can focus on protecting our customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Health & Wellness</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Comprehensive medical, dental, and vision coverage</li>
                <li>• Mental health support and counseling</li>
                <li>• Gym membership reimbursement</li>
                <li>• Wellness programs and activities</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Financial Benefits</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Competitive salary and equity packages</li>
                <li>• 401(k) with company matching</li>
                <li>• Performance bonuses</li>
                <li>• Stock purchase plans</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Work-Life Balance</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Flexible work arrangements</li>
                <li>• Unlimited PTO policy</li>
                <li>• Remote work options</li>
                <li>• Family leave programs</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Professional Development</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Training and certification programs</li>
                <li>• Conference attendance support</li>
                <li>• Internal mobility opportunities</li>
                <li>• Mentorship programs</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Perks</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Catered meals and snacks</li>
                <li>• Transportation subsidies</li>
                <li>• Technology allowances</li>
                <li>• Employee recognition programs</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Community Impact</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Volunteer time off</li>
                <li>• Charitable matching programs</li>
                <li>• Sustainability initiatives</li>
                <li>• Community outreach programs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Open Positions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Current Openings
          </h2>
          <p className="text-xl text-gray-600">
            Join our growing team and help shape the future of cybersecurity
          </p>
        </div>

        <div className="space-y-6">
          {/* Engineering Positions */}
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Senior Software Engineer - Security Platform</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    San Francisco, CA / Remote
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    Engineering
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Full-time
                  </span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
            <p className="text-gray-600 mt-4">
              Design and build scalable security infrastructure components for our flagship Lucent platform. 
              Work with cutting-edge technologies in cloud security, threat detection, and incident response.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Machine Learning Engineer - Threat Detection</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Boston, MA / Remote
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    Engineering
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Full-time
                  </span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
            <p className="text-gray-600 mt-4">
              Develop advanced ML models for threat detection and behavioral analysis. Apply deep learning 
              techniques to identify anomalies and predict security incidents before they occur.
            </p>
          </div>

          {/* Sales Positions */}
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Enterprise Sales Executive</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    New York, NY / Remote
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    Sales
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Full-time
                  </span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
            <p className="text-gray-600 mt-4">
              Drive revenue growth by selling our comprehensive cybersecurity solutions to enterprise clients. 
              Build relationships with C-level executives and technical decision makers.
            </p>
          </div>

          {/* Marketing Positions */}
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Product Marketing Manager</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    San Francisco, CA
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    Marketing
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Full-time
                  </span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
            <p className="text-gray-600 mt-4">
              Lead go-to-market strategies for our cybersecurity products. Create compelling messaging and 
              content that resonates with technical and business audiences.
            </p>
          </div>

          {/* Customer Success */}
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Customer Success Manager</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Austin, TX / Remote
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    Customer Success
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Full-time
                  </span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
            </div>
            <p className="text-gray-600 mt-4">
              Ensure customer success and retention by building strong relationships with enterprise clients. 
              Drive adoption and maximize value from our cybersecurity solutions.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Don't see a position that matches your skills?
          </p>
          <button className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
            Submit General Application
          </button>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join our team and help protect the digital future
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              View All Positions
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Learn About Our Culture
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}