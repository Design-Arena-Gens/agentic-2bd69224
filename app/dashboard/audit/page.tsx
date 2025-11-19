'use client';

import { useEffect, useState } from 'react';
import { AuditLog } from '@/lib/types';
import { FiActivity, FiFilter } from 'react-icons/fi';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAuditLogs();
  }, []);

  const fetchAuditLogs = async () => {
    try {
      const demoLogs: AuditLog[] = [
        {
          id: '1',
          userId: 'admin1',
          userEmail: 'admin@workflicks.in',
          action: 'CREATE',
          resource: 'job',
          resourceId: 'job123',
          timestamp: new Date('2024-01-23T10:30:00'),
          ipAddress: '192.168.1.1',
          details: { title: 'Senior React Developer', companyId: 'comp1' },
        },
        {
          id: '2',
          userId: 'admin1',
          userEmail: 'admin@workflicks.in',
          action: 'UPDATE',
          resource: 'company',
          resourceId: 'comp1',
          timestamp: new Date('2024-01-23T09:15:00'),
          ipAddress: '192.168.1.1',
          details: { field: 'isVerified', oldValue: false, newValue: true },
        },
        {
          id: '3',
          userId: 'recruiter1',
          userEmail: 'john@techcorp.com',
          action: 'UPDATE',
          resource: 'application',
          resourceId: 'app456',
          timestamp: new Date('2024-01-23T08:45:00'),
          ipAddress: '192.168.1.2',
          details: { status: 'shortlisted' },
        },
        {
          id: '4',
          userId: 'admin1',
          userEmail: 'admin@workflicks.in',
          action: 'DELETE',
          resource: 'user',
          resourceId: 'user789',
          timestamp: new Date('2024-01-22T16:20:00'),
          ipAddress: '192.168.1.1',
          details: { email: 'removed@example.com', reason: 'policy_violation' },
        },
        {
          id: '5',
          userId: 'admin2',
          userEmail: 'mike@workflicks.in',
          action: 'UPDATE',
          resource: 'settings',
          resourceId: 'system',
          timestamp: new Date('2024-01-22T14:00:00'),
          ipAddress: '192.168.1.3',
          details: { maintenanceMode: true },
        },
      ];
      setLogs(demoLogs);
    } catch (error) {
      console.error('Error fetching audit logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'CREATE':
        return 'bg-green-100 text-green-800';
      case 'UPDATE':
        return 'bg-blue-100 text-blue-800';
      case 'DELETE':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
          <p className="text-gray-600 mt-2">Track all system activities and changes</p>
        </div>
        <button className="btn btn-secondary flex items-center gap-2">
          <FiFilter />
          <span>Filter Logs</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Timestamp</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Resource</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">IP Address</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Details</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-b last:border-b-0 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-600">
                      <div>{log.timestamp.toLocaleDateString()}</div>
                      <div className="text-xs text-gray-400">
                        {log.timestamp.toLocaleTimeString()}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium text-gray-900">{log.userEmail}</div>
                      <div className="text-xs text-gray-500">{log.userId}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getActionColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm text-gray-900">{log.resource}</div>
                      <div className="text-xs text-gray-500 font-mono">{log.resourceId}</div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 font-mono">
                      {log.ipAddress || 'N/A'}
                    </td>
                    <td className="py-3 px-4">
                      <details className="cursor-pointer">
                        <summary className="text-sm text-primary-600 hover:text-primary-700">
                          View Details
                        </summary>
                        <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-x-auto">
                          {JSON.stringify(log.details, null, 2)}
                        </pre>
                      </details>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
