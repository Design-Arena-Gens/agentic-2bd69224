'use client';

import { useEffect, useState } from 'react';
import { Application } from '@/lib/types';
import { FiDownload, FiEye, FiMail } from 'react-icons/fi';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<Application['status'] | 'all'>('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const demoApplications: Application[] = [
        {
          id: '1',
          jobId: 'job1',
          userId: 'user1',
          candidateName: 'Alice Johnson',
          candidateEmail: 'alice@example.com',
          resumeURL: 'https://example.com/resume1.pdf',
          coverLetter: 'I am very interested in this position...',
          status: 'pending',
          appliedAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-20'),
        },
        {
          id: '2',
          jobId: 'job1',
          userId: 'user2',
          candidateName: 'Bob Smith',
          candidateEmail: 'bob@example.com',
          resumeURL: 'https://example.com/resume2.pdf',
          coverLetter: 'With 5 years of experience...',
          status: 'reviewed',
          appliedAt: new Date('2024-01-19'),
          updatedAt: new Date('2024-01-21'),
        },
        {
          id: '3',
          jobId: 'job2',
          userId: 'user3',
          candidateName: 'Carol Davis',
          candidateEmail: 'carol@example.com',
          resumeURL: 'https://example.com/resume3.pdf',
          coverLetter: 'I believe my skills align perfectly...',
          status: 'shortlisted',
          appliedAt: new Date('2024-01-18'),
          updatedAt: new Date('2024-01-22'),
        },
        {
          id: '4',
          jobId: 'job2',
          userId: 'user4',
          candidateName: 'David Wilson',
          candidateEmail: 'david@example.com',
          resumeURL: 'https://example.com/resume4.pdf',
          coverLetter: 'Thank you for considering my application...',
          status: 'rejected',
          appliedAt: new Date('2024-01-17'),
          updatedAt: new Date('2024-01-23'),
        },
      ];
      setApplications(demoApplications);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (applicationId: string, newStatus: Application['status']) => {
    try {
      setApplications(applications.map(app =>
        app.id === applicationId ? { ...app, status: newStatus, updatedAt: new Date() } : app
      ));
    } catch (error) {
      console.error('Error updating application status:', error);
    }
  };

  const getStatusBadgeColor = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'shortlisted':
        return 'bg-purple-100 text-purple-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'hired':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredApplications = applications.filter(app => {
    if (statusFilter === 'all') return true;
    return app.status === statusFilter;
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Applications</h1>
        <p className="text-gray-600 mt-2">Review and manage job applications</p>
      </div>

      <div className="card mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-2 rounded-lg ${
              statusFilter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({applications.length})
          </button>
          {(['pending', 'reviewed', 'shortlisted', 'rejected', 'hired'] as Application['status'][]).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg ${
                statusFilter === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({applications.filter(a => a.status === status).length})
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredApplications.map((application) => (
            <div key={application.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-lg">
                      {application.candidateName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{application.candidateName}</h3>
                      <p className="text-sm text-gray-600">{application.candidateEmail}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${getStatusBadgeColor(application.status)}`}>
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </span>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-700 line-clamp-2">{application.coverLetter}</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Applied: {application.appliedAt.toLocaleDateString()}</span>
                    <span>Updated: {application.updatedAt.toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="ml-4">
                  <div className="flex items-center gap-2 mb-4">
                    <a
                      href={application.resumeURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      title="View Resume"
                    >
                      <FiEye />
                    </a>
                    <a
                      href={application.resumeURL}
                      download
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                      title="Download Resume"
                    >
                      <FiDownload />
                    </a>
                    <a
                      href={`mailto:${application.candidateEmail}`}
                      className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg"
                      title="Contact Candidate"
                    >
                      <FiMail />
                    </a>
                  </div>

                  <select
                    value={application.status}
                    onChange={(e) => updateApplicationStatus(application.id, e.target.value as Application['status'])}
                    className="input text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="hired">Hired</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
