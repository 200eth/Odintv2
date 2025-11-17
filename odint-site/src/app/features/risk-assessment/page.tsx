import { TrendingUp, Shield, AlertTriangle, BarChart3, Target, CheckCircle } from 'lucide-react';

export default function RiskAssessmentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Risk Assessment
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto">
              Comprehensive risk assessment and vulnerability management to identify and mitigate security risks
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Proactive Risk Management
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Identify, assess, and prioritize security risks across your entire organization. Our comprehensive 
              risk assessment platform provides continuous vulnerability scanning, threat modeling, and risk 
              scoring to help you make informed security decisions and allocate resources effectively.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Target className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Comprehensive Assessment</h3>
                  <p className="text-gray-600">Evaluate risks across technology, processes, and people</p>
                </div>
              </div>
              <div className="flex items-start">
                <TrendingUp className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Continuous Monitoring</h3>
                  <p className="text-gray-600">Ongoing risk assessment and trend analysis</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Risk Mitigation</h3>
                  <p className="text-gray-600">Actionable recommendations to reduce risk exposure</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">95%</div>
              <div className="text-gray-600 mb-4">Risk Reduction Rate</div>
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;24h</div>
              <div className="text-gray-600 mb-4">Assessment Completion Time</div>
              <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-gray-600">Coverage Scope</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Risk Assessment
            </h2>
            <p className="text-xl text-gray-600">
              Advanced risk identification and evaluation capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                <BarChart3 className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Vulnerability Scanning</h3>
              <p className="text-gray-600 mb-4">
                Automated vulnerability scanning across networks, systems, and applications to identify 
                security weaknesses and configuration issues.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Network vulnerability assessment</li>
                <li>• Web application scanning</li>
                <li>• Configuration compliance checks</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Threat Modeling</h3>
              <p className="text-gray-600 mb-4">
                Systematic approach to identifying and evaluating potential threats to your systems, 
                data, and business processes.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Asset identification and classification</li>
                <li>• Threat actor analysis</li>
                <li>• Attack vector identification</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Risk Scoring</h3>
              <p className="text-gray-600 mb-4">
                Quantitative risk assessment with customizable risk matrices and scoring models 
                to prioritize security investments.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Quantitative risk analysis</li>
                <li>• Risk matrix customization</li>
                <li>• Priority-based recommendations</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Compliance Assessment</h3>
              <p className="text-gray-600 mb-4">
                Evaluate compliance with regulatory requirements and industry standards including 
                GDPR, HIPAA, PCI DSS, and ISO 27001.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Regulatory compliance evaluation</li>
                <li>• Gap analysis and remediation</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Business Impact Analysis</h3>
              <p className="text-gray-600 mb-4">
                Assess the potential business impact of security risks and prioritize mitigation 
                efforts based on business criticality and operational requirements.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Business process analysis</li>
                <li>• Impact quantification</li>
                <li>• Recovery planning</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <CheckCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Risk Mitigation Planning</h3>
              <p className="text-gray-600 mb-4">
                Develop comprehensive risk mitigation strategies with actionable recommendations, 
                implementation timelines, and cost-benefit analysis.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Mitigation strategy development</li>
                <li>• Cost-benefit analysis</li>
                <li>• Implementation roadmaps</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Management Process */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Risk Management Lifecycle
          </h2>
          <p className="text-xl text-gray-600">
            Systematic approach to managing security risks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="text-center">
            <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-indigo-600 font-bold text-xl">1</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Identify</h3>
            <p className="text-gray-600">
              Systematic identification of assets, threats, and vulnerabilities
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 font-bold text-xl">2</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Assess</h3>
            <p className="text-gray-600">
              Risk analysis and impact evaluation
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 font-bold text-xl">3</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Prioritize</h3>
            <p className="text-gray-600">
              Risk ranking and prioritization
            </p>
          </div>
          <div className="text-center">
            <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-yellow-600 font-bold text-xl">4</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Mitigate</h3>
            <p className="text-gray-600">
              Implementation of risk controls and countermeasures
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-purple-600 font-bold text-xl">5</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Monitor</h3>
            <p className="text-gray-600">
              Continuous monitoring and reassessment
            </p>
          </div>
        </div>
      </div>

      {/* Risk Reporting */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Risk Reporting & Analytics
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive risk reporting and executive dashboards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Executive Dashboards</h3>
              <p className="text-gray-600 mb-4">
                High-level risk overview with key risk indicators and trends for executive decision-making.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Risk heat maps</li>
                <li>• Key risk indicators</li>
                <li>• Trend analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Operational Reports</h3>
              <p className="text-gray-600 mb-4">
                Detailed operational reports for security teams with actionable insights and recommendations.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Vulnerability reports</li>
                <li>• Compliance status</li>
                <li>• Mitigation progress</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Compliance Reports</h3>
              <p className="text-gray-600 mb-4">
                Automated compliance reporting for regulatory requirements and industry standards.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Regulatory compliance</li>
                <li>• Industry standards</li>
                <li>• Audit trail reports</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Assess Your Security Risks?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            See how comprehensive risk assessment can strengthen your security posture
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-900 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}