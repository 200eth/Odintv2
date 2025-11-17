import { Eye, Search, TrendingUp, BarChart3, AlertTriangle, Shield } from 'lucide-react';

export default function SecurityMonitoringPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-900 to-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Security Monitoring
            </h1>
            <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto">
              24/7 continuous monitoring and surveillance to detect anomalies and potential security breaches
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Continuous Security Surveillance
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Maintain constant vigilance over your entire IT infrastructure with our comprehensive security monitoring 
              solution. We monitor networks, systems, applications, and user activities to detect suspicious behavior 
              and potential security incidents before they escalate.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Eye className="w-6 h-6 text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Comprehensive Visibility</h3>
                  <p className="text-gray-600">Monitor all aspects of your IT infrastructure and security posture</p>
                </div>
              </div>
              <div className="flex items-start">
                <Search className="w-6 h-6 text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Intelligent Analysis</h3>
                  <p className="text-gray-600">AI-powered analysis to identify patterns and anomalies</p>
                </div>
              </div>
              <div className="flex items-start">
                <AlertTriangle className="w-6 h-6 text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Proactive Alerts</h3>
                  <p className="text-gray-600">Real-time notifications for suspicious activities</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">24/7</div>
              <div className="text-gray-600 mb-4">Continuous Monitoring</div>
              <div className="text-4xl font-bold text-blue-600 mb-2">100M+</div>
              <div className="text-gray-600 mb-4">Events Analyzed Daily</div>
              <div className="text-4xl font-bold text-green-600 mb-2">99.9%</div>
              <div className="text-gray-600">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Advanced Monitoring Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive monitoring across all security domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <Eye className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Network Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Monitor network traffic, detect intrusions, and identify suspicious communication patterns 
                across your entire network infrastructure.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Network traffic analysis</li>
                <li>• Intrusion detection</li>
                <li>• Communication pattern analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Log Analysis</h3>
              <p className="text-gray-600 mb-4">
                Collect and analyze logs from all systems and applications to identify security events, 
                anomalies, and compliance violations.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Centralized log collection</li>
                <li>• Automated log analysis</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Endpoint Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Monitor endpoint activities, detect malware, and track user behavior to identify 
                potential security threats at the device level.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Endpoint activity tracking</li>
                <li>• Malware detection</li>
                <li>• User behavior analytics</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Performance Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Track system performance metrics and identify potential security issues that may 
                indicate compromise or unauthorized access.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Performance metrics tracking</li>
                <li>• Resource utilization monitoring</li>
                <li>• Anomaly detection</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                <Search className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Threat Hunting</h3>
              <p className="text-gray-600 mb-4">
                Proactively search for advanced threats and persistent attacks that may have 
                evaded traditional security controls.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Proactive threat searches</li>
                <li>• Advanced threat indicators</li>
                <li>• Hypothesis-based investigations</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                <AlertTriangle className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Compliance Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Ensure continuous compliance with regulatory requirements and industry standards 
                through automated compliance monitoring and reporting.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Regulatory compliance tracking</li>
                <li>• Automated compliance reporting</li>
                <li>• Policy violation detection</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Monitoring Dashboard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Centralized Monitoring Dashboard
          </h2>
          <p className="text-xl text-gray-600">
            Single pane of glass for all your security monitoring needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Real-Time Alerts</h3>
            <p className="text-gray-600 mb-4">
              Receive instant notifications for security events and anomalies with customizable alert rules and escalation procedures.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Customizable alert rules</li>
              <li>• Multi-channel notifications</li>
              <li>• Escalation procedures</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Advanced Analytics</h3>
            <p className="text-gray-600 mb-4">
              Analyze security data with advanced analytics, machine learning, and threat intelligence to identify patterns and trends.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Machine learning analytics</li>
              <li>• Threat intelligence integration</li>
              <li>• Predictive analytics</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Reporting & Compliance</h3>
            <p className="text-gray-600 mb-4">
              Generate comprehensive security reports and maintain compliance with automated reporting and audit trails.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Automated reporting</li>
              <li>• Compliance dashboards</li>
              <li>• Audit trail maintenance</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-red-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Enhance Your Security Monitoring?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            See how continuous monitoring can protect your organization 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-900 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}