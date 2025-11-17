import { CheckCircle, FileText, Shield, Users, Calendar, AlertTriangle } from 'lucide-react';

export default function ComplianceManagementPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-teal-900 to-teal-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Compliance Management
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto">
              Streamline compliance with regulatory requirements and industry standards through automated monitoring and reporting
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Automated Compliance Management
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Simplify compliance with complex regulatory requirements through automated monitoring, continuous 
              assessment, and comprehensive reporting. Stay ahead of regulatory changes and maintain compliance 
              across multiple frameworks simultaneously.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-teal-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Multi-Framework Support</h3>
                  <p className="text-gray-600">Support for GDPR, HIPAA, PCI DSS, ISO 27001, and more</p>
                </div>
              </div>
              <div className="flex items-start">
                <FileText className="w-6 h-6 text-teal-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Automated Documentation</h3>
                  <p className="text-gray-600">Generate compliance reports and audit trails automatically</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-teal-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Continuous Monitoring</h3>
                  <p className="text-gray-600">Real-time compliance status monitoring and alerts</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">95%</div>
              <div className="text-gray-600 mb-4">Compliance Automation</div>
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;1 day</div>
              <div className="text-gray-600 mb-4">Audit Preparation Time</div>
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-gray-600">Framework Coverage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Compliance Features
            </h2>
            <p className="text-xl text-gray-600">
              Streamline compliance across multiple frameworks and standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-teal-100 rounded-lg mb-4">
                <CheckCircle className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Policy Management</h3>
              <p className="text-gray-600 mb-4">
                Centralized policy management with automated compliance mapping, version control, 
                and policy enforcement across your organization.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Centralized policy repository</li>
                <li>• Automated compliance mapping</li>
                <li>• Policy version control</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Audit Management</h3>
              <p className="text-gray-600 mb-4">
                Streamline audit processes with automated evidence collection, audit trail generation, 
                and compliance reporting for internal and external audits.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Automated evidence collection</li>
                <li>• Audit trail generation</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Risk Assessment</h3>
              <p className="text-gray-600 mb-4">
                Continuous risk assessment with compliance gap analysis, risk scoring, 
                and mitigation recommendations aligned with regulatory requirements.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Compliance gap analysis</li>
                <li>• Risk scoring and prioritization</li>
                <li>• Mitigation recommendations</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Control Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Automated monitoring of security controls with real-time compliance status, 
                control effectiveness measurement, and deviation alerts.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Real-time compliance status</li>
                <li>• Control effectiveness measurement</li>
                <li>• Deviation alerts</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                <FileText className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Documentation Management</h3>
              <p className="text-gray-600 mb-4">
                Centralized documentation management with automated report generation, 
                evidence collection, and document version control.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Automated report generation</li>
                <li>• Evidence collection</li>
                <li>• Document version control</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Incident Management</h3>
              <p className="text-gray-600 mb-4">
                Compliance-focused incident management with regulatory reporting, 
                breach notification workflows, and remediation tracking.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Regulatory reporting</li>
                <li>• Breach notification workflows</li>
                <li>• Remediation tracking</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Frameworks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Supported Compliance Frameworks
          </h2>
          <p className="text-xl text-gray-600">
            Comprehensive support for major regulatory frameworks and industry standards
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">GDPR</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">HIPAA</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">PCI DSS</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">ISO 27001</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">SOC 2</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">CCPA</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">SOX</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">NIST</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Process */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Compliance Management Process
            </h2>
            <p className="text-xl text-gray-600">
              Streamlined approach to achieving and maintaining compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-teal-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-teal-600 font-bold text-xl">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Assessment</h3>
              <p className="text-gray-600">
                Comprehensive compliance gap analysis and risk assessment
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Implementation</h3>
              <p className="text-gray-600">
                Automated implementation of required controls and procedures
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 font-bold text-xl">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Monitoring</h3>
              <p className="text-gray-600">
                Continuous monitoring and automated compliance validation
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Reporting</h3>
              <p className="text-gray-600">
                Automated reporting and audit trail generation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-teal-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Simplify Your Compliance Management?
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            See how automated compliance management can reduce your audit preparation time by 90%
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-teal-900 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}