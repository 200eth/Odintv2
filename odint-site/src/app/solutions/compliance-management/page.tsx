import Image from 'next/image'

export default function ComplianceManagementPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-lime-900 to-lime-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Compliance management"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Compliance Management</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Comprehensive compliance management and regulatory adherence solutions
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Achieve Regulatory Compliance
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Compliance Management solution provides comprehensive tools and frameworks 
                to help your organization meet regulatory requirements and industry standards.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-lime-600 rounded-full mr-3"></div>
                  Regulatory compliance automation
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-lime-600 rounded-full mr-3"></div>
                  Policy management and enforcement
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-lime-600 rounded-full mr-3"></div>
                  Audit trail and reporting
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-lime-600 rounded-full mr-3"></div>
                  Risk assessment and management
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Compliance Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Standards Covered</span>
                    <span className="text-lime-600 font-semibold">50+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Audit Automation</span>
                    <span className="text-lime-600 font-semibold">90%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Reporting Time</span>
                    <span className="text-lime-600 font-semibold">&lt; 1 hr</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Global Coverage</span>
                    <span className="text-lime-600 font-semibold">Worldwide</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-lime-600 to-lime-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Achieve Compliance Excellence
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Streamline your compliance management with automated solutions.
            </p>
            <button className="bg-white text-lime-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Compliance Management
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}