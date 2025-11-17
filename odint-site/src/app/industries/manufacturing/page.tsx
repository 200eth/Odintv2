import Image from 'next/image'

export default function ManufacturingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1581094794329-c8112b2ae5bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Manufacturing security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Manufacturing</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Industrial cybersecurity solutions for manufacturing and critical infrastructure protection
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Industrial Operations
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides specialized cybersecurity solutions for manufacturing organizations, 
                protecting industrial control systems, operational technology, and intellectual property 
                from cyber threats and industrial espionage.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Industrial control system (ICS) security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Operational technology (OT) protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Supply chain security and vendor management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Intellectual property and trade secret protection
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Manufacturing Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">ICS/OT Coverage</span>
                    <span className="text-indigo-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Downtime Prevention</span>
                    <span className="text-indigo-600 font-semibold">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Supply Chain Security</span>
                    <span className="text-indigo-600 font-semibold">End-to-end</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Threat Detection</span>
                    <span className="text-indigo-600 font-semibold">Real-time</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Manufacturing Operations
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect industrial systems and intellectual property with manufacturing-focused security solutions.
            </p>
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Manufacturing Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}