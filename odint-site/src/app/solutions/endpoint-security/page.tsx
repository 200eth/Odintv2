import { Shield, Zap, Eye, Users, TrendingUp, AlertTriangle } from 'lucide-react';

export default function EndpointSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Endpoint Security
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive endpoint protection to secure all devices across your organization
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Advanced Endpoint Protection
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Protect every endpoint in your organization with comprehensive security that goes beyond traditional antivirus. 
              Our endpoint security solution combines AI-powered threat detection, behavioral analysis, and real-time 
              protection to secure laptops, desktops, mobile devices, and servers.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Multi-Layer Protection</h3>
                  <p className="text-gray-600">Advanced threat protection with multiple security layers</p>
                </div>
              </div>
              <div className="flex items-start">
                <Zap className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Lightning Performance</h3>
                  <p className="text-gray-600">Fast scanning with minimal system impact</p>
                </div>
              </div>
              <div className="flex items-start">
                <Eye className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Complete Visibility</h3>
                  <p className="text-gray-600">Full visibility into endpoint activities</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-gray-600 mb-4">Detection Rate</div>
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;1%</div>
              <div className="text-gray-600 mb-4">System Impact</div>
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Protection</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Endpoint Protection
            </h2>
            <p className="text-xl text-gray-600">
              Advanced security features for complete endpoint protection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Next-Gen Antivirus</h3>
              <p className="text-gray-600 mb-4">
                AI-powered antivirus protection that goes beyond signature-based detection to identify 
                and block known and unknown threats.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Machine learning threat detection</li>
                <li>• Behavioral analysis</li>
                <li>• Zero-day protection</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">EDR Capabilities</h3>
              <p className="text-gray-600 mb-4">
                Endpoint Detection and Response (EDR) capabilities for advanced threat hunting, 
                investigation, and incident response.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Threat hunting tools</li>
                <li>• Incident investigation</li>
                <li>• Forensic analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Device Control</h3>
              <p className="text-gray-600 mb-4">
                Control and monitor USB devices, external storage, and other peripherals to prevent 
                data leakage and malware introduction.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• USB device control</li>
                <li>• Peripheral management</li>
                <li>• Data loss prevention</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Protection Capabilities */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Multi-Vector Protection
          </h2>
          <p className="text-xl text-gray-600">
            Protection against all major threat vectors
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">Malware</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">Ransomware</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">Phishing</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">Zero-Day</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Management & Deployment */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Centralized Management
            </h2>
            <p className="text-xl text-gray-600">
              Easy deployment and management across your entire organization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Cloud Management</h3>
              <p className="text-gray-600 mb-4">
                Manage all endpoints from a single cloud-based console with real-time visibility and control.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Centralized policy management</li>
                <li>• Real-time endpoint visibility</li>
                <li>• Remote deployment capabilities</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Automated Deployment</h3>
              <p className="text-gray-600 mb-4">
                Deploy endpoint protection across your organization with automated installation and configuration.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Silent installation</li>
                <li>• Automated updates</li>
                <li>• Configuration management</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Reporting & Analytics</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive reporting and analytics to track security posture and endpoint health.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Security posture reports</li>
                <li>• Threat intelligence analytics</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Secure Your Endpoints?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            See how our endpoint security solution can protect your organization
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