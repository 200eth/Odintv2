import Image from 'next/image'

export default function SecurityConsultingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[62vh] bg-gradient-to-br from-purple-900 to-purple-700 flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Security consulting"
          fill
          className="object-cover mix-blend-overlay opacity-20"
          priority
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Security Consulting</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Expert security consulting and advisory services for enterprise transformation
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Expert Security Guidance
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Lucent's Security Consulting services provide expert guidance and strategic advice 
                to help organizations build and maintain robust security programs.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Security strategy and planning
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Architecture design and review
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Compliance and audit support
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  Incident response planning
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Consulting Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Expert Consultants</span>
                    <span className="text-purple-600 font-semibold">500+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Industries Served</span>
                    <span className="text-purple-600 font-semibold">25+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Success Rate</span>
                    <span className="text-purple-600 font-semibold">98%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Global Reach</span>
                    <span className="text-purple-600 font-semibold">Worldwide</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Transform Your Security
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Get expert guidance to build and maintain robust security programs.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started with Security Consulting
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}