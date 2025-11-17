import Image from 'next/image'

export default function EmailSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-green-900 to-green-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Email security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Email Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Advanced email protection against phishing, malware, and business email compromise
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Your Email Communications
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Email Security solution provides comprehensive protection against email-based threats, 
                including phishing attacks, malware, ransomware, and business email compromise attempts.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  Advanced anti-phishing and anti-malware protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  Business email compromise detection and prevention
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  Email encryption and data loss prevention
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  URL and attachment sandboxing
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Email Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Spam Blocked</span>
                    <span className="text-green-600 font-semibold">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Phishing Detection</span>
                    <span className="text-green-600 font-semibold">99.7%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Malware Blocked</span>
                    <span className="text-green-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Response Time</span>
                    <span className="text-green-600 font-semibold">&lt; 100ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Email Security Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Anti-Phishing</h3>
                  <p className="text-gray-600">
                    Advanced machine learning to detect and block sophisticated phishing attempts
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Sandbox Analysis</h3>
                  <p className="text-gray-600">
                    Safe execution environment for analyzing suspicious URLs and attachments
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">BEC Protection</h3>
                  <p className="text-gray-600">
                    Detection of business email compromise and impersonation attempts
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Email Communications
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your organization from email-based threats with Lucent's advanced email security.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Email Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}