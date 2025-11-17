import { Zap, Clock, Settings, Users, Target, AlertCircle } from 'lucide-react';

export default function IncidentResponsePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Incident Response
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
              Automated incident response to minimize damage and restore operations quickly
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Rapid Response Automation
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              When security incidents occur, every second counts. Our automated incident response system 
              immediately analyzes threats, executes predefined response procedures, and coordinates with 
              your security team to minimize impact and restore normal operations.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Instant Response</h3>
                  <p className="text-gray-600">Automated threat containment within seconds of detection</p>
                </div>
              </div>
              <div className="flex items-start">
                <Zap className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Smart Orchestration</h3>
                  <p className="text-gray-600">Coordinate response across multiple security tools and teams</p>
                </div>
              </div>
              <div className="flex items-start">
                <Target className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Precise Actions</h3>
                  <p className="text-gray-600">Targeted response based on threat type and severity</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">&lt;30 sec</div>
              <div className="text-gray-600 mb-4">Average Response Time</div>
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600 mb-4">Automated Resolution Rate</div>
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Available Response</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Automated Response Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive incident response automation for all threat types
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Settings className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Playbook Automation</h3>
              <p className="text-gray-600 mb-4">
                Execute predefined response procedures automatically based on incident type, severity, 
                and your organization's specific requirements.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Customizable response workflows</li>
                <li>• Conditional logic execution</li>
                <li>• Multi-step response procedures</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Team Coordination</h3>
              <p className="text-gray-600 mb-4">
                Automatically notify and coordinate with the right team members based on incident 
                type, severity, and escalation procedures.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Smart escalation procedures</li>
                <li>• Role-based notifications</li>
                <li>• External stakeholder alerts</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Threat Containment</h3>
              <p className="text-gray-600 mb-4">
                Automatically isolate threats, block malicious IPs, and contain incidents to prevent 
                lateral movement and minimize damage.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Network isolation controls</li>
                <li>• Malicious IP blocking</li>
                <li>• System quarantine procedures</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Response Workflow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Incident Response Workflow
          </h2>
          <p className="text-xl text-gray-600">
            Streamlined process from detection to resolution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 font-bold text-xl">1</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Detection</h3>
            <p className="text-gray-600">
              Threat detected and analyzed for severity and type
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 font-bold text-xl">2</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Assessment</h3>
            <p className="text-gray-600">
              Automated assessment determines appropriate response actions
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-purple-600 font-bold text-xl">3</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Response</h3>
            <p className="text-gray-600">
              Automated response procedures executed to contain threat
            </p>
          </div>
          <div className="text-center">
            <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-red-600 font-bold text-xl">4</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Recovery</h3>
            <p className="text-gray-600">
              System restoration and post-incident analysis
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Automate Your Incident Response?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            See how automated response can reduce incident resolution time by 90%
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