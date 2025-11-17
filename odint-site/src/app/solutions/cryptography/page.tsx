import Image from 'next/image'

export default function CryptographyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Cryptography"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Cryptography</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Advanced encryption and cryptographic solutions for data protection
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Advanced Cryptographic Solutions
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Cryptography solution provides enterprise-grade encryption and cryptographic services 
                to protect sensitive data and communications across your organization.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Data encryption and key management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Digital signatures and certificates
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Hardware security modules (HSM)
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Quantum-resistant cryptography
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Cryptography Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Encryption Standards</span>
                    <span className="text-indigo-600 font-semibold">FIPS 140-2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Key Management</span>
                    <span className="text-indigo-600 font-semibold">Automated</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Algorithm Support</span>
                    <span className="text-indigo-600 font-semibold">50+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Performance</span>
                    <span className="text-indigo-600 font-semibold">High Speed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Implement Advanced Cryptography
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your data with enterprise-grade cryptographic solutions.
            </p>
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Cryptography
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}