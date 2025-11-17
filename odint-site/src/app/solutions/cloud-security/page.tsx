import { Cloud, Shield, Lock, Eye, Users, TrendingUp } from 'lucide-react';

export default function CloudSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Cloud Security
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto">
              Comprehensive cloud security to protect your multi-cloud infrastructure and applications
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Multi-Cloud Security Platform
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Secure your cloud infrastructure across AWS, Azure, Google Cloud, and hybrid environments. 
              Our cloud security solution provides comprehensive protection for cloud workloads, data, and 
              applications with automated compliance and threat detection.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Cloud className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Multi-Cloud Support</h3>
                  <p className="text-gray-600">Unified security across AWS, Azure, and Google Cloud</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Workload Protection</h3>
                  <p className="text-gray-600">Secure cloud workloads and containers</p>
                </div>
              </div>
              <div className="flex items-start">
                <Lock className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Data Security</h3>
                  <p className="text-gray-600">Protect cloud data with encryption and access controls</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">99.9%</div>
              <div className="text-gray-600 mb-4">Cloud Uptime</div>
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;1 min</div>
              <div className="text-gray-600 mb-4">Deployment Time</div>
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-gray-600">Compliance Coverage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Cloud Protection
            </h2>
            <p className="text-xl text-gray-600">
              Advanced security features for complete cloud protection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <Cloud className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Cloud Workload Protection</h3>
              <p className="text-gray-600 mb-4">
                Secure cloud workloads with runtime protection, vulnerability scanning, 
                and compliance monitoring across all cloud environments.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Runtime protection</li>
                <li>• Vulnerability scanning</li>
                <li>• Compliance monitoring</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Container Security</h3>
              <p className="text-gray-600 mb-4">
                Protect containerized applications with image scanning, runtime security, 
                and Kubernetes security posture management.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Image vulnerability scanning</li>
                <li>• Runtime security</li>
                <li>• Kubernetes security</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Lock className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Cloud Data Security</h3>
              <p className="text-gray-600 mb-4">
                Secure cloud data with encryption, access controls, data loss prevention, 
                and compliance monitoring across cloud storage services.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Data encryption</li>
                <li>• Access controls</li>
                <li>• Data loss prevention</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Security Capabilities */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Multi-Cloud Security Capabilities
          </h2>
          <p className="text-xl text-gray-600">
            Unified security across major cloud platforms
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">AWS Security</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">Azure Security</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">Google Cloud</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">Hybrid Cloud</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Compliance */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Cloud Compliance & Governance
            </h2>
            <p className="text-xl text-gray-600">
              Automated compliance monitoring and governance across cloud environments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Compliance Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Continuous monitoring of cloud compliance with automated assessments and reporting.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Automated compliance checks</li>
                <li>• Real-time violation alerts</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Security Posture Management</h3>
              <p className="text-gray-600 mb-4">
                Manage and improve cloud security posture with automated remediation and best practices.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Security posture assessment</li>
                <li>• Automated remediation</li>
                <li>• Best practice recommendations</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Identity & Access Management</h3>
              <p className="text-gray-600 mb-4">
                Secure cloud identity and access with role-based access controls and privileged access management.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Role-based access control</li>
                <li>• Privileged access management</li>
                <li>• Identity governance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Secure Your Cloud Infrastructure?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            See how our cloud security solution can protect your multi-cloud environment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-900 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}