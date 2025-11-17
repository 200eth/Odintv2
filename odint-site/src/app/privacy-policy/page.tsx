import { Shield, Eye, Lock, Users, Globe, Database, AlertTriangle, CheckCircle } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Our commitment to protecting your personal information and data privacy
            </p>
          </div>
        </div>
      </div>

      {/* Policy Overview */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-blue-50 rounded-lg p-8 mb-12">
          <div className="flex items-center mb-4">
            <Shield className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Our Privacy Commitment</h2>
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
            At Odint Technologies, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use our Lucent platform and services.
          </p>
        </div>

        {/* Effective Date */}
        <div className="bg-gray-50 rounded-lg p-6 mb-12">
          <p className="text-gray-600">
            <strong>Effective Date:</strong> January 1, 2025<br />
            <strong>Last Updated:</strong> January 1, 2025
          </p>
        </div>

        {/* Table of Contents */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Table of Contents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <a href="#information-collection" className="block text-blue-600 hover:text-blue-700">
                1. Information We Collect
              </a>
              <a href="#information-use" className="block text-blue-600 hover:text-blue-700">
                2. How We Use Your Information
              </a>
              <a href="#information-sharing" className="block text-blue-600 hover:text-blue-700">
                3. Information Sharing and Disclosure
              </a>
              <a href="#data-security" className="block text-blue-600 hover:text-blue-700">
                4. Data Security
              </a>
            </div>
            <div className="space-y-2">
              <a href="#data-retention" className="block text-blue-600 hover:text-blue-700">
                5. Data Retention
              </a>
              <a href="#your-rights" className="block text-blue-600 hover:text-blue-700">
                6. Your Privacy Rights
              </a>
              <a href="#international-transfers" className="block text-blue-600 hover:text-blue-700">
                7. International Data Transfers
              </a>
              <a href="#contact-us" className="block text-blue-600 hover:text-blue-700">
                8. Contact Us
              </a>
            </div>
          </div>
        </div>

        {/* Section 1: Information Collection */}
        <section id="information-collection" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Database className="w-6 h-6 text-blue-600 mr-3" />
            1. Information We Collect
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Personal Information</h3>
              <p className="text-gray-600 mb-4">
                We collect personal information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Name, email address, phone number, and job title</li>
                <li>Company name, industry, and business address</li>
                <li>Account credentials and authentication data</li>
                <li>Billing and payment information</li>
                <li>Communication preferences and feedback</li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Usage Information</h3>
              <p className="text-gray-600 mb-4">
                We automatically collect information about your use of our services:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Log data, IP addresses, and device information</li>
                <li>Browser type and operating system details</li>
                <li>Pages visited and features used</li>
                <li>Time spent on our platform</li>
                <li>Referring URLs and clickstream data</li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Security Data</h3>
              <p className="text-gray-600 mb-4">
                As a cybersecurity platform, we process security-related data:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Security logs and event data</li>
                <li>Threat intelligence and indicators</li>
                <li>Network traffic and metadata</li>
                <li>Incident reports and analysis</li>
                <li>Vulnerability assessment results</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: Information Use */}
        <section id="information-use" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Eye className="w-6 h-6 text-blue-600 mr-3" />
            2. How We Use Your Information
          </h2>
          
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              We use the information we collect for various purposes, including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Service Delivery</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Providing and maintaining our services</li>
                  <li>Processing transactions and billing</li>
                  <li>Customer support and communication</li>
                  <li>Platform security and monitoring</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Improvement & Development</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Enhancing platform features</li>
                  <li>Developing new services</li>
                  <li>Performance optimization</li>
                  <li>User experience improvements</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Information Sharing */}
        <section id="information-sharing" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Users className="w-6 h-6 text-blue-600 mr-3" />
            3. Information Sharing and Disclosure
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">When We Share Information</h3>
              <p className="text-gray-600 mb-4">
                We do not sell your personal information. We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>With your consent or at your direction</li>
                <li>With service providers who assist in our operations</li>
                <li>To comply with legal obligations and regulations</li>
                <li>To protect our rights, property, and safety</li>
                <li>In connection with business transfers or acquisitions</li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Third-Party Service Providers</h3>
              </div>
              <p className="text-gray-600">
                We work with trusted third-party service providers who help us operate our business. These providers 
                are contractually obligated to protect your information and use it only for the purposes we specify.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Data Security */}
        <section id="data-security" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Lock className="w-6 h-6 text-blue-600 mr-3" />
            4. Data Security
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Security Measures</h3>
              <p className="text-gray-600 mb-4">
                We implement industry-standard security measures to protect your information:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Encryption in transit and at rest</li>
                  <li>Multi-factor authentication</li>
                  <li>Regular security audits and assessments</li>
                  <li>Access controls and monitoring</li>
                </ul>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Secure development practices</li>
                  <li>Incident response procedures</li>
                  <li>Employee training and awareness</li>
                  <li>Third-party security assessments</li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Security Certifications</h3>
              </div>
              <p className="text-gray-600">
                Our platform maintains industry-recognized security certifications including SOC 2 Type II, 
                ISO 27001, and complies with various regulatory frameworks to ensure the highest level of data protection.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Data Retention */}
        <section id="data-retention" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            5. Data Retention
          </h2>
          
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              We retain your personal information for as long as necessary to fulfill the purposes outlined 
              in this Privacy Policy, unless a longer retention period is required or permitted by law.
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Retention Periods</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Account information: Retained for the duration of your account</li>
                <li>Transaction records: Retained for 7 years for tax and accounting purposes</li>
                <li>Security logs: Retained for 90 days for security monitoring</li>
                <li>Marketing communications: Retained until you unsubscribe</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 6: Your Rights */}
        <section id="your-rights" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="w-6 h-6 text-blue-600 mr-3" />
            6. Your Privacy Rights
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Rights Under GDPR</h3>
              <p className="text-gray-600 mb-4">
                If you are located in the European Economic Area, you have the following rights:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Right to access your personal data</li>
                  <li>Right to rectify inaccurate data</li>
                  <li>Right to erasure (right to be forgotten)</li>
                  <li>Right to restrict processing</li>
                </ul>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Right to data portability</li>
                  <li>Right to object to processing</li>
                  <li>Right to withdraw consent</li>
                  <li>Rights related to automated decision-making</li>
                </ul>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Rights Under CCPA</h3>
              <p className="text-gray-600 mb-4">
                California residents have additional rights under the California Consumer Privacy Act:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Right to know what personal information is collected</li>
                <li>Right to know whether personal information is sold or disclosed</li>
                <li>Right to say no to the sale of personal information</li>
                <li>Right to access your personal information</li>
                <li>Right to equal service and price</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 7: International Transfers */}
        <section id="international-transfers" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            7. International Data Transfers
          </h2>
          
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              Your information may be transferred to and processed in countries other than your own. 
              When we transfer your information internationally, we ensure appropriate safeguards are in place:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Standard Contractual Clauses approved by the European Commission</li>
              <li>Adequacy decisions from regulatory authorities</li>
              <li>Binding Corporate Rules where applicable</li>
              <li>Additional technical and organizational measures</li>
            </ul>
          </div>
        </section>

        {/* Section 8: Contact Us */}
        <section id="contact-us" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            8. Contact Us
          </h2>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="font-semibold text-gray-900 w-32">Email:</span>
                <span className="text-gray-600">privacy@odint-technologies.com</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-900 w-32">Address:</span>
                <span className="text-gray-600">
                  Data Protection Officer<br />
                  Odint Technologies Sdn Bhd<br />
                  Level 45, Menara Citibank<br />
                  165 Jalan Ampang, 50450 Kuala Lumpur<br />
                  Malaysia
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-900 w-32">Phone:</span>
                <span className="text-gray-600">+60 3-2382 8888</span>
              </div>
            </div>
          </div>
        </section>

        {/* Updates to Privacy Policy */}
        <div className="bg-gray-50 rounded-lg p-6 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Updates to This Policy</h2>
          <p className="text-gray-600">
            We may update this Privacy Policy from time to time. We will notify you of any material changes 
            by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage 
            you to review this Privacy Policy periodically for any changes.
          </p>
        </div>

        {/* Consent */}
        <div className="bg-blue-900 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Your Privacy Matters to Us</h2>
          <p className="text-blue-100 mb-6">
            By using our services, you acknowledge that you have read and understood this Privacy Policy. 
            We are committed to protecting your privacy and handling your data responsibly.
          </p>
          <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            I Understand and Accept
          </button>
        </div>
      </div>
    </div>
  );
}