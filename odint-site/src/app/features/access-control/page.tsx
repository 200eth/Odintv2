import { Lock, Key, Shield, UserCheck, Eye, Settings, Users } from 'lucide-react';

export default function AccessControlPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Access Control
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto">
              Comprehensive identity and access management to ensure only authorized users access your critical resources
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Identity-Centric Security
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Implement zero-trust access control with comprehensive identity management, multi-factor authentication, 
              and granular permissions. Ensure that only the right people have access to the right resources at the right time.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Lock className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Zero-Trust Architecture</h3>
                  <p className="text-gray-600">Never trust, always verify - every access request is authenticated and authorized</p>
                </div>
              </div>
              <div className="flex items-start">
                <Key className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Granular Permissions</h3>
                  <p className="text-gray-600">Fine-grained access controls based on roles, attributes, and context</p>
                </div>
              </div>
              <div className="flex items-start">
                <UserCheck className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Identity Verification</h3>
                  <p className="text-gray-600">Multi-factor authentication and continuous identity verification</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">99.99%</div>
              <div className="text-gray-600 mb-4">Authentication Success Rate</div>
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;2 sec</div>
              <div className="text-gray-600 mb-4">Average Login Time</div>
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
              Comprehensive Access Management
            </h2>
            <p className="text-xl text-gray-600">
              Advanced identity and access management capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Multi-Factor Authentication</h3>
              <p className="text-gray-600 mb-4">
                Implement strong authentication with multiple factors including biometrics, hardware tokens, 
                and mobile push notifications.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Biometric authentication</li>
                <li>• Hardware security keys</li>
                <li>• Mobile push notifications</li>
                <li>• SMS and email verification</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Role-Based Access Control</h3>
              <p className="text-gray-600 mb-4">
                Define and manage user roles with granular permissions based on job functions, 
                responsibilities, and organizational hierarchy.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Hierarchical role management</li>
                <li>• Dynamic role assignment</li>
                <li>• Permission inheritance</li>
                <li>• Role-based policies</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Privileged Access Management</h3>
              <p className="text-gray-600 mb-4">
                Secure and monitor privileged accounts with session recording, password vaulting, 
                and just-in-time access controls.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Session recording and monitoring</li>
                <li>• Password vault and rotation</li>
                <li>• Just-in-time access</li>
                <li>• Privileged session management</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                <Settings className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Single Sign-On (SSO)</h3>
              <p className="text-gray-600 mb-4">
                Enable seamless access across multiple applications with centralized authentication 
                and unified identity management.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• SAML and OAuth support</li>
                <li>• Active Directory integration</li>
                <li>• Social login options</li>
                <li>• Custom identity providers</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <Eye className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Access Analytics</h3>
              <p className="text-gray-600 mb-4">
                Monitor and analyze access patterns with comprehensive reporting, anomaly detection, 
                and compliance auditing capabilities.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Access pattern analysis</li>
                <li>• Anomaly detection</li>
                <li>• Compliance reporting</li>
                <li>• Risk assessment scoring</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                <Key className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Identity Governance</h3>
              <p className="text-gray-600 mb-4">
                Manage the entire identity lifecycle with automated provisioning, deprovisioning, 
                and regular access reviews.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Automated user provisioning</li>
                <li>• Access certification workflows</li>
                <li>• Identity lifecycle management</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance & Standards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Compliance & Standards
          </h2>
          <p className="text-xl text-gray-600">
            Meet regulatory requirements and industry standards
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">SOC 2</h4>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h4 className="font-semibold text-gray-900">ISO 27001</h4>
            </div>
          </div>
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
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Implement Zero-Trust Access Control?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            See how comprehensive access management can secure your organization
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