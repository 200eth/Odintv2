import { Shield, Zap, Eye, Brain, AlertTriangle } from 'lucide-react';

export default function ThreatDetectionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Threat Detection
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Advanced AI-powered threat detection to identify and neutralize cyber threats before they impact your business
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Real-Time Threat Intelligence
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Our advanced threat detection system leverages machine learning algorithms and behavioral analysis 
              to identify known and unknown threats in real-time. With continuous monitoring and instant alerting, 
              you can respond to threats before they cause damage.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Multi-Vector Detection</h3>
                  <p className="text-gray-600">Detect threats across networks, endpoints, emails, and cloud environments</p>
                </div>
              </div>
              <div className="flex items-start">
                <Zap className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Lightning-Fast Response</h3>
                  <p className="text-gray-600">Automated threat neutralization within seconds of detection</p>
                </div>
              </div>
              <div className="flex items-start">
                <Eye className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">24/7 Monitoring</h3>
                  <p className="text-gray-600">Continuous surveillance with expert analyst oversight</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-gray-600 mb-4">Detection Accuracy</div>
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;1 sec</div>
              <div className="text-gray-600 mb-4">Average Response Time</div>
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Continuous Monitoring</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Advanced Detection Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive threat detection across all attack vectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered Analysis</h3>
              <p className="text-gray-600 mb-4">
                Machine learning algorithms analyze patterns and behaviors to detect anomalies that traditional 
                signature-based systems miss.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Behavioral pattern recognition</li>
                <li>• Predictive threat modeling</li>
                <li>• Adaptive learning capabilities</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Zero-Day Protection</h3>
              <p className="text-gray-600 mb-4">
                Detect and respond to previously unknown threats using advanced heuristics and sandbox analysis.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Exploit detection</li>
                <li>• Malware sandboxing</li>
                <li>• Vulnerability assessment</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Threat Intelligence</h3>
              <p className="text-gray-600 mb-4">
                Leverage global threat intelligence feeds and industry-specific indicators to stay ahead of emerging threats.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Global threat feeds</li>
                <li>• Industry-specific IOCs</li>
                <li>• Real-time threat updates</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Integration Capabilities */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Seamless Integration
          </h2>
          <p className="text-xl text-gray-600">
            Works with your existing security infrastructure
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">SIEM Integration</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">SOAR Platforms</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">Cloud Services</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-4">
              <h4 className="font-semibold text-gray-900">Network Tools</h4>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Enhance Your Threat Detection?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            See how our advanced threat detection can protect your organization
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