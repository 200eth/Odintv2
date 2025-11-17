import Image from 'next/image'

export default function EnergyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-yellow-900 to-yellow-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Energy security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Energy</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Critical infrastructure cybersecurity solutions for energy and utilities companies
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Critical Energy Infrastructure
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides specialized cybersecurity solutions for energy companies, 
                protecting critical infrastructure including power grids, oil and gas facilities, 
                and renewable energy systems from cyber threats and attacks.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3"></div>
                  SCADA and industrial control system security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3"></div>
                  Smart grid and smart meter security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3"></div>
                  Pipeline and facility monitoring
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3"></div>
                  Renewable energy system protection
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Energy Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Infrastructure Coverage</span>
                    <span className="text-yellow-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Threat Detection</span>
                    <span className="text-yellow-600 font-semibold">99.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Response Time</span>
                    <span className="text-yellow-600 font-semibold">&lt; 1 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Grid Reliability</span>
                    <span className="text-yellow-600 font-semibold">99.99%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Energy Infrastructure
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect critical energy infrastructure with comprehensive cybersecurity solutions.
            </p>
            <button className="bg-white text-yellow-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Energy Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}