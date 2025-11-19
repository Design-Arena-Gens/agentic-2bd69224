'use client';

import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { FiBriefcase, FiUsers, FiFileText, FiTrendingUp } from 'react-icons/fi';

interface Stats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  totalCompanies: number;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    totalCompanies: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // These would be real queries in production
        setStats({
          totalJobs: 247,
          activeJobs: 189,
          totalApplications: 1523,
          totalCompanies: 85,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: 'Total Jobs',
      value: stats.totalJobs,
      icon: <FiBriefcase className="text-3xl" />,
      color: 'bg-blue-500',
    },
    {
      label: 'Active Jobs',
      value: stats.activeJobs,
      icon: <FiTrendingUp className="text-3xl" />,
      color: 'bg-green-500',
    },
    {
      label: 'Applications',
      value: stats.totalApplications,
      icon: <FiFileText className="text-3xl" />,
      color: 'bg-purple-500',
    },
    {
      label: 'Companies',
      value: stats.totalCompanies,
      icon: <FiUsers className="text-3xl" />,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.displayName}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your job portal today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {loading ? '...' : stat.value.toLocaleString()}
                </p>
              </div>
              <div className={`${stat.color} text-white p-4 rounded-lg`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New job posted', job: 'Senior React Developer', time: '2 hours ago' },
              { action: 'Application received', job: 'Product Manager', time: '4 hours ago' },
              { action: 'Company verified', job: 'TechCorp Industries', time: '6 hours ago' },
              { action: 'Job expired', job: 'Junior Designer', time: '1 day ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{activity.action}</p>
                  <p className="text-gray-600 text-sm">{activity.job}</p>
                  <p className="text-gray-400 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="btn btn-primary w-full text-left flex items-center gap-3">
              <FiBriefcase />
              <span>Create New Job</span>
            </button>
            <button className="btn btn-secondary w-full text-left flex items-center gap-3">
              <FiUsers />
              <span>Add Company</span>
            </button>
            <button className="btn btn-secondary w-full text-left flex items-center gap-3">
              <FiFileText />
              <span>Review Applications</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
