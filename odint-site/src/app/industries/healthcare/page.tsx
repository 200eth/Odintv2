import Image from 'next/image'

export default function HealthcarePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-green-900 to-green-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Healthcare security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Healthcare</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            HIPAA-compliant cybersecurity solutions for hospitals, clinics, and healthcare providers
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Patient Data and Systems
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides specialized cybersecurity solutions for healthcare organizations, 
                ensuring HIPAA compliance and protecting sensitive patient health information 
                from cyber threats and ransomware attacks.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  HIPAA compliance and data protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  Electronic health record (EHR) security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  Medical device and IoT security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  Ransomware protection and recovery
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Healthcare Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">HIPAA Compliance</span>
                    <span className="text-green-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Ransomware Protection</span>
                    <span className="text-green-600 font-semibold">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Data Encryption</span>
                    <span className="text-green-600 font-semibold">End-to-end</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Recovery Time</span>
                    <span className="text-green-600 font-semibold">&lt; 4 hrs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Industry Challenges */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Healthcare Industry Challenges
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">HIPAA Compliance</h3>
                  <p className="text-gray-600">
                    Ensure full compliance with HIPAA regulations and protect patient privacy
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Ransomware Protection</h3>
                  <p className="text-gray-600">
                    Protect against ransomware attacks that can disrupt critical healthcare services
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Medical Device Security</h3>
                  <p className="text-gray-600">
                    Secure connected medical devices and protect patient safety
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Healthcare Organization
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect patient data and ensure HIPAA compliance with healthcare-focused security solutions.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Healthcare Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}