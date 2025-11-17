import Image from 'next/image'

export default function ThreatIntelligencePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-red-900 to-red-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Threat intelligence security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Threat Intelligence</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Advanced threat intelligence to stay ahead of cyber adversaries and protect your organization
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Intelligence-Driven Security
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Threat Intelligence solution provides real-time insights into emerging threats, 
                adversary tactics, and vulnerability intelligence to help you proactively defend against 
                sophisticated cyber attacks.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Real-time threat feeds from global sources
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Advanced threat actor profiling and tracking
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Vulnerability intelligence and exploit detection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-600 rounded-full mr-3"></div>
                  Dark web monitoring and intelligence gathering
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Threat Intelligence Metrics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Threat Sources</span>
                    <span className="text-red-600 font-semibold">500+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Update Frequency</span>
                    <span className="text-red-600 font-semibold">Real-time</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Threat Actors Tracked</span>
                    <span className="text-red-600 font-semibold">10,000+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">IOC Database</span>
                    <span className="text-red-600 font-semibold">50M+ Indicators</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Threat Intelligence Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Threat Hunting</h3>
                  <p className="text-gray-600">
                    Proactive threat hunting with advanced analytics and behavioral analysis
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">IOC Analysis</h3>
                  <p className="text-gray-600">
                    Comprehensive indicator of compromise analysis and correlation
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Risk Scoring</h3>
                  <p className="text-gray-600">
                    Dynamic risk scoring based on threat severity and business impact
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Stay Ahead of Threats
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Transform your security posture with actionable threat intelligence from Lucent.
            </p>
            <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Threat Intelligence
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}