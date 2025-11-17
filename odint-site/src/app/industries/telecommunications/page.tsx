import Image from 'next/image'

export default function TelecommunicationsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-purple-900 to-purple-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Telecommunications security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Telecommunications</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Network security solutions for telecommunications providers and service operators
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Telecommunications Networks
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides specialized cybersecurity solutions for telecommunications companies, 
                protecting network infrastructure, customer data, and communication systems 
                from cyber threats and service disruptions.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Network infrastructure security and monitoring
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  5G and mobile network protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Customer data and privacy protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Service availability and DDoS protection
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Telecom Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Network Uptime</span>
                    <span className="text-purple-600 font-semibold">99.999%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">DDoS Mitigation</span>
                    <span className="text-purple-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Data Throughput</span>
                    <span className="text-purple-600 font-semibold">Unlimited</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Global Coverage</span>
                    <span className="text-purple-600 font-semibold">Worldwide</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Telecommunications Infrastructure
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect network infrastructure and customer data with telecom-focused security solutions.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Telecommunications Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}