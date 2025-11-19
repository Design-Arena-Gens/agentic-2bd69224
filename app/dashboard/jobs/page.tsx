'use client';

import { useEffect, useState } from 'react';
import { collection, query, getDocs, orderBy, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Job } from '@/lib/types';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiMapPin, FiBriefcase } from 'react-icons/fi';
import Link from 'next/link';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      // Demo data - in production this would query Firestore
      const demoJobs: Job[] = [
        {
          id: '1',
          title: 'Senior React Developer',
          description: 'We are looking for an experienced React developer...',
          companyId: 'comp1',
          companyName: 'TechCorp',
          location: 'San Francisco, CA',
          type: 'full-time',
          experience: '5+ years',
          salary: { min: 120000, max: 180000, currency: 'USD' },
          skills: ['React', 'TypeScript', 'Node.js'],
          requirements: ['5+ years of React experience', 'Strong TypeScript skills'],
          benefits: ['Health Insurance', '401k', 'Remote Work'],
          category: 'Engineering',
          isActive: true,
          featured: true,
          views: 1250,
          applications: 45,
          createdBy: 'user1',
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15'),
          expiresAt: new Date('2024-03-15'),
        },
        {
          id: '2',
          title: 'Product Manager',
          description: 'Join our product team to shape the future...',
          companyId: 'comp2',
          companyName: 'StartupXYZ',
          location: 'Remote',
          type: 'full-time',
          experience: '3-5 years',
          salary: { min: 100000, max: 150000, currency: 'USD' },
          skills: ['Product Strategy', 'Agile', 'Analytics'],
          requirements: ['3+ years PM experience', 'Strong analytical skills'],
          benefits: ['Equity', 'Flexible Hours', 'Health Insurance'],
          category: 'Product',
          isActive: true,
          featured: false,
          views: 890,
          applications: 32,
          createdBy: 'user2',
          createdAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-20'),
          expiresAt: new Date('2024-03-20'),
        },
        {
          id: '3',
          title: 'UX Designer',
          description: 'Create beautiful and intuitive user experiences...',
          companyId: 'comp3',
          companyName: 'DesignStudio',
          location: 'New York, NY',
          type: 'contract',
          experience: '2-4 years',
          salary: { min: 80000, max: 120000, currency: 'USD' },
          skills: ['Figma', 'User Research', 'Prototyping'],
          requirements: ['Portfolio required', 'Experience with design systems'],
          benefits: ['Flexible Schedule', 'Professional Development'],
          category: 'Design',
          isActive: false,
          featured: false,
          views: 456,
          applications: 18,
          createdBy: 'user3',
          createdAt: new Date('2024-01-10'),
          updatedAt: new Date('2024-01-25'),
          expiresAt: new Date('2024-02-10'),
        },
      ];
      setJobs(demoJobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleJobStatus = async (jobId: string, currentStatus: boolean) => {
    try {
      setJobs(jobs.map(job =>
        job.id === jobId ? { ...job, isActive: !currentStatus } : job
      ));
    } catch (error) {
      console.error('Error updating job status:', error);
    }
  };

  const deleteJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;

    try {
      setJobs(jobs.filter(job => job.id !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'active') return job.isActive;
    if (filter === 'inactive') return !job.isActive;
    return true;
  });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Listings</h1>
          <p className="text-gray-600 mt-2">Manage all job postings across the platform</p>
        </div>
        <Link href="/dashboard/jobs/create" className="btn btn-primary flex items-center gap-2">
          <FiPlus />
          <span>Create Job</span>
        </Link>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Jobs ({jobs.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg ${
              filter === 'active'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Active ({jobs.filter(j => j.isActive).length})
          </button>
          <button
            onClick={() => setFilter('inactive')}
            className={`px-4 py-2 rounded-lg ${
              filter === 'inactive'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Inactive ({jobs.filter(j => !j.isActive).length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredJobs.map((job) => (
            <div key={job.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                    {job.featured && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                        Featured
                      </span>
                    )}
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        job.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {job.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-3">{job.companyName}</p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FiMapPin />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiBriefcase />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiEye />
                      {job.views} views
                    </span>
                    <span>{job.applications} applications</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.slice(0, 5).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => toggleJobStatus(job.id, job.isActive)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      job.isActive
                        ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {job.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => deleteJob(job.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
