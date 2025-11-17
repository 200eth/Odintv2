import Image from 'next/image'

export default function WebSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-cyan-900 to-cyan-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Web security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Web Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive web application and API security protection
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Your Web Applications
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Web Security solution provides comprehensive protection for web applications, 
                APIs, and web services against modern cyber threats and attacks.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-cyan-600 rounded-full mr-3"></div>
                  Web Application Firewall (WAF) protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-cyan-600 rounded-full mr-3"></div>
                  API security and rate limiting
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-cyan-600 rounded-full mr-3"></div>
                  DDoS protection and mitigation
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-cyan-600 rounded-full mr-3"></div>
                  Bot detection and management
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Web Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Threat Blocked</span>
                    <span className="text-cyan-600 font-semibold">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Response Time</span>
                    <span className="text-cyan-600 font-semibold">&lt; 10ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Uptime SLA</span>
                    <span className="text-cyan-600 font-semibold">99.99%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Global PoPs</span>
                    <span className="text-cyan-600 font-semibold">200+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Web Applications
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your web applications and APIs from modern cyber threats.
            </p>
            <button className="bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Web Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}