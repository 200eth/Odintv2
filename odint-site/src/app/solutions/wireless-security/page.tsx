import Image from 'next/image'

export default function WirelessSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-emerald-900 to-emerald-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Wireless security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Wireless Security</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Advanced wireless network security and protection against wireless threats
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Your Wireless Networks
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Wireless Security solution provides comprehensive protection for wireless networks, 
                including Wi-Fi, cellular, and other wireless communication protocols.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></div>
                  Wireless intrusion detection and prevention
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></div>
                  Rogue access point detection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></div>
                  Wireless network encryption
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></div>
                  Mobile device security
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Wireless Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Protocol Coverage</span>
                    <span className="text-emerald-600 font-semibold">15+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Detection Speed</span>
                    <span className="text-emerald-600 font-semibold">&lt; 1 sec</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Network Types</span>
                    <span className="text-emerald-600 font-semibold">All Major</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Encryption Standards</span>
                    <span className="text-emerald-600 font-semibold">Latest</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Wireless Networks
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your wireless infrastructure from modern threats and attacks.
            </p>
            <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Wireless Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}