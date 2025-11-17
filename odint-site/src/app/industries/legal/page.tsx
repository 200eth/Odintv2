import Image from 'next/image'

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Legal security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Legal</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Confidential data protection and compliance solutions for law firms and legal organizations
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Attorney-Client Privilege
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides specialized cybersecurity solutions for law firms and legal organizations, 
                protecting confidential client information, case materials, and attorney work product 
                while ensuring compliance with legal industry regulations.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Attorney-client privilege protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Case management system security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  E-discovery and litigation support security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                  Regulatory compliance and ethics requirements
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Legal Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Privilege Protection</span>
                    <span className="text-indigo-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Confidentiality</span>
                    <span className="text-indigo-600 font-semibold">Military-grade</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Compliance Standards</span>
                    <span className="text-indigo-600 font-semibold">All Major</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Response Time</span>
                    <span className="text-indigo-600 font-semibold">&lt; 1 hr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Legal Practice
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect client confidentiality and legal data with specialized security solutions for law firms.
            </p>
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Legal Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}