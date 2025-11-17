import { Shield, Network, Lock, Eye, Users, TrendingUp } from 'lucide-react';

export default function NetworkSecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Network Security
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
              Comprehensive network protection to secure your infrastructure and prevent unauthorized access
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Network Infrastructure Protection
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Secure your network infrastructure with comprehensive protection against intrusions, malware, 
              and unauthorized access. Our network security solution provides real-time threat detection, 
              traffic analysis, and automated response to keep your network safe and compliant.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Network className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Complete Network Visibility</h3>
                  <p className="text-gray-600">Monitor all network traffic and identify potential threats</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Advanced Threat Protection</h3>
                  <p className="text-gray-600">Block sophisticated attacks and zero-day threats</p>
                </div>
              </div>
              <div className="flex items-start">
                <Lock className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Secure Access Control</h3>
                  <p className="text-gray-600">Prevent unauthorized access and data exfiltration</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">99.9%</div>
              <div className="text-gray-600 mb-4">Threat Detection Rate</div>
              <div className="text-4xl font-bold text-blue-600 mb-2">&lt;1ms</div>
              <div className="text-gray-600 mb-4">Response Time</div>
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Network Monitoring</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Network Protection
            </h2>
            <p className="text-xl text-gray-600">
              Advanced security features for complete network protection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Network className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Next-Gen Firewall</h3>
              <p className="text-gray-600 mb-4">
                Advanced firewall protection with deep packet inspection, application control, 
                and intrusion prevention capabilities.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Deep packet inspection</li>
                <li>• Application-layer filtering</li>
                <li>• Intrusion prevention</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Network Traffic Analysis</h3>
              <p className="text-gray-600 mb-4">
                Real-time network traffic analysis to detect anomalies, suspicious activities, 
                and potential security threats.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Behavioral analysis</li>
                <li>• Anomaly detection</li>
                <li>• Threat hunting</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <Lock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure VPN Access</h3>
              <p className="text-gray-600 mb-4">
                Secure remote access with encrypted VPN connections, multi-factor authentication, 
                and granular access controls.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Encrypted connections</li>
                <li>• Multi-factor authentication</li>
                <li>• Access controls</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Network Segmentation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Network Segmentation & Micro-Segmentation
          </h2>
          <p className="text-xl text-gray-600">
            Isolate and protect critical network segments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Zero-Trust Network</h3>
            <p className="text-gray-600 mb-4">
              Implement zero-trust principles with network micro-segmentation and least-privilege access controls.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Micro-segmentation</li>
              <li>• Least-privilege access</li>
              <li>• Continuous verification</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Application Segmentation</h3>
            <p className="text-gray-600 mb-4">
              Secure application communications with application-layer segmentation and policy enforcement.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Application-layer policies</li>
              <li>• Service-to-service security</li>
              <li>• API protection</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Lateral Movement Prevention</h3>
            <p className="text-gray-600 mb-4">
              Prevent attackers from moving laterally within your network through intelligent segmentation.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Lateral movement detection</li>
              <li>• Network isolation</li>
              <li>• Attack surface reduction</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Secure Your Network Infrastructure?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            See how our network security solution can protect your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-900 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}