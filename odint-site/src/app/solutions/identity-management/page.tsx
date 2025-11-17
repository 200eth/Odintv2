import Image from 'next/image'

export default function IdentityManagementPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-purple-900 to-purple-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Identity management security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Identity Management</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Secure identity and access management solutions for the modern enterprise
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Control Who Accesses What
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Identity Management solution provides comprehensive identity governance, 
                single sign-on, and privileged access management to ensure the right people have 
                the right access at the right time.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Single sign-on across all applications and systems
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Multi-factor authentication and adaptive access controls
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Automated user provisioning and deprovisioning
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Comprehensive audit trails and compliance reporting
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Identity Management Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Authentication Methods</span>
                    <span className="text-purple-600 font-semibold">15+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Provisioning Time</span>
                    <span className="text-purple-600 font-semibold">&lt; 5 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Integration Support</span>
                    <span className="text-purple-600 font-semibold">500+ Apps</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Compliance Standards</span>
                    <span className="text-purple-600 font-semibold">SOC 2, ISO 27001</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Identity Management Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Single Sign-On</h3>
                  <p className="text-gray-600">
                    Seamless authentication across all your applications with one set of credentials
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Multi-Factor Authentication</h3>
                  <p className="text-gray-600">
                    Advanced MFA with biometrics, tokens, and adaptive authentication methods
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Privileged Access</h3>
                  <p className="text-gray-600">
                    Secure management of privileged accounts and elevated access permissions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Digital Identity
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Implement comprehensive identity management that scales with your organization.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Identity Management
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}