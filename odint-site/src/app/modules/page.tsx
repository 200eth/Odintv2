import { Shield, Zap, Lock, Eye, Bell, TrendingUp } from 'lucide-react';

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Lucent Modules
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive cybersecurity modules designed to protect your digital assets and ensure business continuity
            </p>
          </div>
        </div>
      </div>

      {/* Modules Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Threat Detection</h3>
            <p className="text-gray-600 mb-4">
              Advanced threat detection using AI and machine learning to identify and respond to cyber threats in real-time.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Real-time monitoring</li>
              <li>• Behavioral analysis</li>
              <li>• Threat intelligence</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
              <Zap className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Incident Response</h3>
            <p className="text-gray-600 mb-4">
              Automated incident response capabilities to minimize damage and restore normal operations quickly.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Automated workflows</li>
              <li>• Playbook execution</li>
              <li>• Recovery procedures</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Access Control</h3>
            <p className="text-gray-600 mb-4">
              Comprehensive identity and access management to ensure only authorized users can access critical resources.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Multi-factor authentication</li>
              <li>• Role-based permissions</li>
              <li>• Single sign-on</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
              <Eye className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Security Monitoring</h3>
            <p className="text-gray-600 mb-4">
              24/7 security monitoring and surveillance to detect anomalies and potential security breaches.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Continuous monitoring</li>
              <li>• Log analysis</li>
              <li>• Anomaly detection</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
              <Bell className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Alert Management</h3>
            <p className="text-gray-600 mb-4">
              Intelligent alert management system that prioritizes and routes security alerts to the right teams.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Smart prioritization</li>
              <li>• Automated routing</li>
              <li>• Escalation procedures</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Risk Assessment</h3>
            <p className="text-gray-600 mb-4">
              Comprehensive risk assessment and vulnerability management to identify and mitigate security risks.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Vulnerability scanning</li>
              <li>• Risk scoring</li>
              <li>• Compliance reporting</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Integration Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Seamless Integration
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our modules integrate seamlessly with your existing infrastructure and security tools
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h4 className="font-semibold text-gray-900">SIEM Integration</h4>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h4 className="font-semibold text-gray-900">SOAR Platforms</h4>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h4 className="font-semibold text-gray-900">Cloud Services</h4>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h4 className="font-semibold text-gray-900">API Connectivity</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Enhance Your Security Posture?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Explore how Lucent's modules can protect your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}