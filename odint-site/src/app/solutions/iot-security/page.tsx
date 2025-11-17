import Image from 'next/image'

export default function IoTSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-teal-900 to-teal-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="IoT security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">IoT Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive security for Internet of Things devices and networks
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Your Connected Devices
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's IoT Security solution provides comprehensive protection for Internet of Things devices, 
                networks, and data, ensuring your connected ecosystem remains secure and compliant.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Device discovery and asset management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Network segmentation and micro-segmentation
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Firmware and patch management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Anomaly detection and behavioral analysis
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">IoT Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Device Discovery</span>
                    <span className="text-teal-600 font-semibold">100% Visibility</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Threat Detection</span>
                    <span className="text-teal-600 font-semibold">99.5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Protocol Support</span>
                    <span className="text-teal-600 font-semibold">50+ Standards</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Response Time</span>
                    <span className="text-teal-600 font-semibold">&lt; 1 sec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              IoT Security Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Device Management</h3>
                  <p className="text-gray-600">
                    Complete lifecycle management for IoT devices from deployment to retirement
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Network Security</h3>
                  <p className="text-gray-600">
                    Network segmentation and secure communication protocols for IoT networks
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-lg p-6 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Threat Detection</h3>
                  <p className="text-gray-600">
                    AI-powered anomaly detection for IoT-specific threats and attacks
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your IoT Ecosystem
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your connected devices and networks with comprehensive IoT security solutions.
            </p>
            <button className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with IoT Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}