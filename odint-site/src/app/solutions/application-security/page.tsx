import Image from 'next/image'

export default function ApplicationSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Application security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Application Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive application security testing and protection throughout the development lifecycle
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Your Applications from Code to Cloud
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Application Security solution provides comprehensive testing, monitoring, and protection 
                for your applications throughout the entire development lifecycle, from initial coding to production deployment.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Static and dynamic application security testing
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Runtime application self-protection (RASP)
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  API security testing and monitoring
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Container and microservices security
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Application Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Vulnerability Detection</span>
                    <span className="text-indigo-600 font-semibold">99.9% Coverage</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Testing Speed</span>
                    <span className="text-indigo-600 font-semibold">10x Faster</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">False Positive Rate</span>
                    <span className="text-indigo-600 font-semibold">&lt; 1%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Languages Supported</span>
                    <span className="text-indigo-600 font-semibold">50+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Application Security Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">SAST/DAST Testing</h3>
                  <p className="text-gray-600">
                    Comprehensive static and dynamic analysis to identify vulnerabilities early
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Runtime Protection</h3>
                  <p className="text-gray-600">
                    Real-time application protection against attacks and exploitation attempts
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">API Security</h3>
                  <p className="text-gray-600">
                    Specialized testing and monitoring for REST, GraphQL, and microservices APIs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Applications
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Build security into every stage of your application development lifecycle.
            </p>
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Application Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}