import Image from 'next/image'

export default function RetailPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-orange-900 to-orange-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Retail security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Retail</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive cybersecurity solutions for retail businesses and e-commerce platforms
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Secure Retail Operations
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides specialized cybersecurity solutions for retail businesses, 
                protecting customer payment data, inventory systems, and e-commerce platforms 
                from cyber threats and data breaches.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                  PCI DSS compliance for payment processing
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                  Point-of-sale (POS) system security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                  E-commerce platform protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                  Customer data and loyalty program security
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Retail Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">PCI Compliance</span>
                    <span className="text-orange-600 font-semibold">Level 1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Transaction Security</span>
                    <span className="text-orange-600 font-semibold">99.99%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Fraud Prevention</span>
                    <span className="text-orange-600 font-semibold">Real-time</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Data Protection</span>
                    <span className="text-orange-600 font-semibold">End-to-end</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Retail Business
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect customer payments and retail operations with comprehensive security solutions.
            </p>
            <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Retail Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}