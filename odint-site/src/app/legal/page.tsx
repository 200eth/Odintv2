import { FileText, Scale, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Legal Information
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Important legal information, terms of service, and compliance documentation
            </p>
          </div>
        </div>
      </div>

      {/* Legal Documents Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Terms of Service</h3>
            <p className="text-gray-600 mb-4">
              Read our terms and conditions for using Lucent platform and services.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View Terms of Service
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Privacy Policy</h3>
            <p className="text-gray-600 mb-4">
              Learn how we collect, use, and protect your personal information.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View Privacy Policy
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
              <Scale className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Service Level Agreement</h3>
            <p className="text-gray-600 mb-4">
              Review our commitments to service availability, performance, and support.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View SLA
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Security Statement</h3>
            <p className="text-gray-600 mb-4">
              Understand our security practices, certifications, and compliance standards.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View Security Statement
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
              <CheckCircle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Compliance Certifications</h3>
            <p className="text-gray-600 mb-4">
              View our industry certifications and compliance achievements.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View Certifications
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
              <FileText className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Data Processing Agreement</h3>
            <p className="text-gray-600 mb-4">
              Legal agreement for data processing under GDPR and other regulations.
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View DPA
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Legal Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Cookie Policy
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Acceptable Use Policy
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              DMCA Policy
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Trademark Guidelines
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Export Compliance
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Anti-Corruption Policy
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Whistleblower Policy
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
              Subpoena Response
            </a>
          </div>
        </div>
      </div>

      {/* Compliance Information */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Compliance & Certifications
            </h2>
            <p className="text-xl text-gray-600">
              Odint Technologies maintains the highest standards of compliance and security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-blue-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">SOC 2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">SOC 2 Type II</h3>
              <p className="text-gray-600 text-sm">
                Certified for security, availability, and confidentiality
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-green-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-green-600 font-bold text-lg">ISO</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">ISO 27001</h3>
              <p className="text-gray-600 text-sm">
                Information Security Management System certified
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-purple-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-lg">GDPR</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">GDPR Compliant</h3>
              <p className="text-gray-600 text-sm">
                Full compliance with EU data protection regulations
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center border border-gray-200">
              <div className="w-16 h-16 bg-yellow-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-yellow-600 font-bold text-lg">HIPAA</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">HIPAA Ready</h3>
              <p className="text-gray-600 text-sm">
                Healthcare data protection and privacy compliance
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Additional Compliance Standards</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Industry Standards</h4>
                <ul className="text-gray-600 space-y-1">
                  <li>• NIST Cybersecurity Framework</li>
                  <li>• CIS Controls Implementation</li>
                  <li>• OWASP Security Guidelines</li>
                  <li>• Cloud Security Alliance (CSA)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Regional Compliance</h4>
                <ul className="text-gray-600 space-y-1">
                  <li>• CCPA (California Consumer Privacy Act)</li>
                  <li>• PIPEDA (Personal Information Protection)</li>
                  <li>• LGPD (Lei Geral de Proteção de Dados)</li>
                  <li>• PDPA (Personal Data Protection Act)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Contact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-blue-900 text-white rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Legal Inquiries</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              For legal matters, compliance questions, or regulatory concerns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-3">Legal Department</h3>
              <p className="text-blue-100 mb-4">
                legal@odint-technologies.com
              </p>
              <p className="text-blue-100 text-sm">
                For contracts, agreements, and legal matters
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold mb-3">Compliance Officer</h3>
              <p className="text-blue-100 mb-4">
                compliance@odint-technologies.com
              </p>
              <p className="text-blue-100 text-sm">
                For regulatory and compliance inquiries
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold mb-3">Data Protection</h3>
              <p className="text-blue-100 mb-4">
                dpo@odint-technologies.com
              </p>
              <p className="text-blue-100 text-sm">
                For data privacy and protection matters
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Need Help Understanding Our Legal Terms?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our legal team is here to answer your questions and provide clarification
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Contact Legal Team
            </button>
            <button className="border-2 border-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-colors">
              Request Legal Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}