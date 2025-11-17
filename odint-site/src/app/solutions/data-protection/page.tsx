import Image from 'next/image'

export default function DataProtectionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Data protection security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Data Protection</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive data security solutions to protect your most valuable assets across all environments
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Your Data Everywhere
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Data Protection solution provides end-to-end encryption, data loss prevention, 
                and backup security to ensure your sensitive information remains protected across all platforms.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Advanced encryption for data at rest and in transit
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Real-time data loss prevention monitoring
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Automated backup and disaster recovery
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Compliance with GDPR, HIPAA, and other regulations
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Data Protection Features</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Encryption Strength</span>
                    <span className="text-blue-600 font-semibold">AES-256</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Backup Frequency</span>
                    <span className="text-blue-600 font-semibold">Real-time</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Recovery Time</span>
                    <span className="text-blue-600 font-semibold">&lt; 15 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Compliance Standards</span>
                    <span className="text-blue-600 font-semibold">Multi-standard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Data Protection Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Data Encryption</h3>
                  <p className="text-gray-600">
                    Military-grade encryption for sensitive data across all storage and transmission channels
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Backup Security</h3>
                  <p className="text-gray-600">
                    Secure backup solutions with automated verification and restoration capabilities
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Access Control</h3>
                  <p className="text-gray-600">
                    Granular permissions and role-based access to prevent unauthorized data access
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Protect Your Critical Data Today
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Don't wait for a data breach. Implement comprehensive data protection with Lucent.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Data Protection
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}