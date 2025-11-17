import Image from 'next/image'

export default function DatabaseSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Database security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Database Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Advanced database protection and monitoring for your critical data assets
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Your Data Assets
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Database Security solution provides comprehensive protection for your databases, 
                including activity monitoring, access control, and vulnerability management.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>
                  Database activity monitoring and auditing
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>
                  Privileged user monitoring and control
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>
                  Database vulnerability assessment
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-600 rounded-full mr-3"></div>
                  Data masking and encryption
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Database Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Database Types</span>
                    <span className="text-slate-600 font-semibold">15+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Query Analysis</span>
                    <span className="text-slate-600 font-semibold">Real-time</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Compliance Reports</span>
                    <span className="text-slate-600 font-semibold">Automated</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Encryption Level</span>
                    <span className="text-slate-600 font-semibold">AES-256</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-slate-600 to-slate-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Databases
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your critical data assets with comprehensive database security solutions.
            </p>
            <button className="bg-white text-slate-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Database Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}