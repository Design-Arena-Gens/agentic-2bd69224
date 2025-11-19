'use client';

import { FiShield, FiAlertTriangle, FiCheckCircle, FiKey, FiLock } from 'react-icons/fi';

export default function SecurityPage() {
  const securityChecks = [
    { name: 'Firestore Security Rules', status: 'passed', message: 'All collections have proper access control' },
    { name: 'Authentication', status: 'passed', message: 'Multi-factor authentication enabled' },
    { name: 'Data Encryption', status: 'passed', message: 'All data encrypted at rest and in transit' },
    { name: 'API Rate Limiting', status: 'warning', message: 'Consider implementing stricter rate limits' },
    { name: 'Backup Schedule', status: 'passed', message: 'Daily automated backups configured' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Security Center</h1>
        <p className="text-gray-600 mt-2">Monitor and manage platform security</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="card bg-green-50 border border-green-200">
          <div className="flex items-center gap-3 mb-2">
            <FiCheckCircle className="text-2xl text-green-600" />
            <h3 className="text-lg font-semibold text-green-900">Security Score</h3>
          </div>
          <div className="text-4xl font-bold text-green-600">95/100</div>
          <p className="text-sm text-green-700 mt-2">Excellent security posture</p>
        </div>

        <div className="card bg-yellow-50 border border-yellow-200">
          <div className="flex items-center gap-3 mb-2">
            <FiAlertTriangle className="text-2xl text-yellow-600" />
            <h3 className="text-lg font-semibold text-yellow-900">Warnings</h3>
          </div>
          <div className="text-4xl font-bold text-yellow-600">1</div>
          <p className="text-sm text-yellow-700 mt-2">Requires attention</p>
        </div>

        <div className="card bg-blue-50 border border-blue-200">
          <div className="flex items-center gap-3 mb-2">
            <FiShield className="text-2xl text-blue-600" />
            <h3 className="text-lg font-semibold text-blue-900">Last Scan</h3>
          </div>
          <div className="text-2xl font-bold text-blue-600">2 hours ago</div>
          <p className="text-sm text-blue-700 mt-2">Next scan in 4 hours</p>
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Security Checks</h2>
        <div className="space-y-3">
          {securityChecks.map((check, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                check.status === 'passed'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-yellow-50 border-yellow-200'
              }`}
            >
              <div className="flex items-start gap-3">
                {check.status === 'passed' ? (
                  <FiCheckCircle className="text-xl text-green-600 mt-0.5" />
                ) : (
                  <FiAlertTriangle className="text-xl text-yellow-600 mt-0.5" />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{check.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{check.message}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded text-xs font-medium ${
                    check.status === 'passed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {check.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FiKey />
            Access Control
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-gray-700">Role-Based Access Control</span>
              <span className="text-green-600 font-medium">Enabled</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-gray-700">Custom Claims</span>
              <span className="text-green-600 font-medium">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-gray-700">Session Timeout</span>
              <span className="text-gray-900 font-medium">24 hours</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FiLock />
            Data Protection
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-gray-700">Encryption at Rest</span>
              <span className="text-green-600 font-medium">Enabled</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-gray-700">SSL/TLS</span>
              <span className="text-green-600 font-medium">Enforced</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-gray-700">Data Sanitization</span>
              <span className="text-green-600 font-medium">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
