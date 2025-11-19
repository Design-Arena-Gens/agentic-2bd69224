'use client';

import { useEffect, useState } from 'react';
import { Company } from '@/lib/types';
import { FiPlus, FiEdit2, FiTrash2, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const demoCompanies: Company[] = [
        {
          id: '1',
          name: 'TechCorp Industries',
          description: 'Leading technology company focused on innovation',
          website: 'https://techcorp.example.com',
          industry: 'Technology',
          size: '1000-5000',
          location: 'San Francisco, CA',
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
          isVerified: true,
          createdBy: 'admin1',
        },
        {
          id: '2',
          name: 'StartupXYZ',
          description: 'Fast-growing startup disrupting the market',
          website: 'https://startupxyz.example.com',
          industry: 'SaaS',
          size: '50-200',
          location: 'Remote',
          createdAt: new Date('2024-01-10'),
          updatedAt: new Date('2024-01-10'),
          isVerified: true,
          createdBy: 'admin1',
        },
        {
          id: '3',
          name: 'DesignStudio Pro',
          description: 'Creative agency specializing in digital design',
          website: 'https://designstudio.example.com',
          industry: 'Design',
          size: '10-50',
          location: 'New York, NY',
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15'),
          isVerified: false,
          createdBy: 'admin1',
        },
      ];
      setCompanies(demoCompanies);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleVerification = async (companyId: string, currentStatus: boolean) => {
    try {
      setCompanies(companies.map(company =>
        company.id === companyId ? { ...company, isVerified: !currentStatus } : company
      ));
    } catch (error) {
      console.error('Error updating company verification:', error);
    }
  };

  const deleteCompany = async (companyId: string) => {
    if (!confirm('Are you sure you want to delete this company?')) return;

    try {
      setCompanies(companies.filter(company => company.id !== companyId));
    } catch (error) {
      console.error('Error deleting company:', error);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Companies</h1>
          <p className="text-gray-600 mt-2">Manage company profiles and verification</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <FiPlus />
          <span>Add Company</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div key={company.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{company.name}</h3>
                    {company.isVerified ? (
                      <FiCheckCircle className="text-green-500" />
                    ) : (
                      <FiXCircle className="text-gray-400" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{company.description}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div>
                  <span className="font-medium">Industry:</span> {company.industry}
                </div>
                <div>
                  <span className="font-medium">Size:</span> {company.size}
                </div>
                <div>
                  <span className="font-medium">Location:</span> {company.location}
                </div>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:underline block"
                >
                  Visit Website
                </a>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t">
                <button
                  onClick={() => toggleVerification(company.id, company.isVerified)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm ${
                    company.isVerified
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {company.isVerified ? 'Unverify' : 'Verify'}
                </button>
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                  <FiEdit2 />
                </button>
                <button
                  onClick={() => deleteCompany(company.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
