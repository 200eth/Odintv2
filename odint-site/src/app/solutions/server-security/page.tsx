import Image from 'next/image'

export default function ServerSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Server security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Server Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive server protection and hardening for enterprise infrastructure
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Your Server Infrastructure
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Server Security solution provides comprehensive protection for physical and virtual servers, 
                including operating system hardening, vulnerability management, and compliance monitoring.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mr-3"></div>
                  Operating system hardening and configuration
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mr-3"></div>
                  Vulnerability scanning and patch management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mr-3"></div>
                  Intrusion detection and prevention
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mr-3"></div>
                  Compliance monitoring and reporting
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Server Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">OS Platforms</span>
                    <span className="text-gray-600 font-semibold">10+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Scan Frequency</span>
                    <span className="text-gray-600 font-semibold">Continuous</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Compliance Standards</span>
                    <span className="text-gray-600 font-semibold">Multiple</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Response Time</span>
                    <span className="text-gray-600 font-semibold">&lt; 5 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Servers
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your server infrastructure with comprehensive security solutions.
            </p>
            <button className="bg-white text-gray-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Server Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}