import { FileText, Download, BookOpen, Video, Calendar, Newspaper, AlertCircle, FileCode, HelpCircle, BookMarked } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Resources
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Access comprehensive resources to help you maximize your cybersecurity investment
            </p>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="sr-only">Overview</h2>
          <p className="text-gray-700 text-lg">
            Explore practical guides, technical briefs, and real-world case studies designed for Malaysian enterprises and public sector teams. All resources focus on external threat intelligence, DRP, and EASM, powered by GenAI. Use these to inform strategy, accelerate rollouts, and support audits. New content is added regularly.
          </p>
        </div>
      </div>

      {/* Resource Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Whitepapers & Reports</h3>
            <p className="text-gray-600 mb-4">
              Deep dives on CTI, DRP, EASM, and GenAI for security leaders and SOC teams.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Case Studies</h3>
            <p className="text-gray-600 mb-4">
              See how telecoms, banks, and agencies improved detection and reduced risk with LUCENT.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mx-auto mb-4">
              <Download className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Product Briefs & Datasheets</h3>
            <p className="text-gray-600 mb-4">
              Concise summaries of modules, features, and integration options.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-4">
              <Video className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Webinars & Events (Malaysia)</h3>
            <p className="text-gray-600 mb-4">
              Sessions on proactive threat intelligence, DRP frameworks, and AI-driven prioritization.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mx-auto mb-4">
              <Newspaper className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Blog & Insights</h3>
            <p className="text-gray-600 mb-4">
              Threat trends, actor behavior, and ATT&CK-aligned defenses with SOC-ready takeaways.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mx-auto mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Security Advisories</h3>
            <p className="text-gray-600 mb-4">
              Notes on exploited CVEs, actor campaigns, and fraud patterns with recommended actions.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-teal-100 rounded-lg mx-auto mb-4">
              <FileCode className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Documentation & APIs</h3>
            <p className="text-gray-600 mb-4">
              Developer docs for REST, CSV exports, and TAXII feeds with best practices.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mx-auto mb-4">
              <HelpCircle className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">FAQs</h3>
            <p className="text-gray-600 mb-4">
              Answers to common questions on coverage, accuracy, deployment, and pricing models.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-lime-100 rounded-lg mx-auto mb-4">
              <BookMarked className="w-6 h-6 text-lime-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Glossary</h3>
            <p className="text-gray-600 mb-4">
              Clear definitions to align teams on CTI, DRP, EASM, IOCs, TTPs, and ATT&CK.
            </p>
            <span className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-semibold cursor-not-allowed select-none" aria-disabled="true">Coming Soon</span>
          </div>
        </div>
      </div>

      
      

      {/* Newsletter Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter for the latest cybersecurity insights and resources
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg bg-blue-900 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white border border-white/30"
            />
            <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
