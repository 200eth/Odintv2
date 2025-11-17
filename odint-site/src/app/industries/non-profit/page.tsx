import Image from 'next/image'

export default function NonProfitPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-teal-900 to-teal-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Non-profit security"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Non-Profit</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Cost-effective cybersecurity solutions for non-profit organizations and charitable institutions
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Your Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent provides cost-effective cybersecurity solutions for non-profit organizations, 
                protecting donor information, financial data, and mission-critical systems 
                while maintaining operational efficiency and budget constraints.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Donor and financial data protection
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Volunteer and staff information security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Fundraising and donation system security
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mr-3"></div>
                  Cost-effective security solutions
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Non-Profit Security Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Cost Effectiveness</span>
                    <span className="text-teal-600 font-semibold">High</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Donor Protection</span>
                    <span className="text-teal-600 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Compliance Support</span>
                    <span className="text-teal-600 font-semibold">Full</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Implementation Time</span>
                    <span className="text-teal-600 font-semibold">&lt; 1 week</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Secure Your Non-Profit Organization
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Protect your mission and donor data with cost-effective security solutions designed for non-profits.
            </p>
            <button className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Non-Profit Security
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}