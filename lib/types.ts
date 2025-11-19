export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  RECRUITER = 'recruiter',
  JOB_SEEKER = 'job_seeker',
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  companyId?: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface Company {
  id: string;
  name: string;
  description: string;
  website: string;
  industry: string;
  size: string;
  logoURL?: string;
  location: string;
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean;
  createdBy: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  companyId: string;
  companyName: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  experience: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  skills: string[];
  requirements: string[];
  benefits: string[];
  category: string;
  isActive: boolean;
  featured: boolean;
  views: number;
  applications: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  candidateName: string;
  candidateEmail: string;
  resumeURL: string;
  coverLetter: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
  appliedAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId: string;
  timestamp: Date;
  ipAddress?: string;
  details?: Record<string, any>;
}

export interface SystemSettings {
  id: string;
  maintenanceMode: boolean;
  allowNewRegistrations: boolean;
  featuredJobsLimit: number;
  jobExpiryDays: number;
  emailNotifications: boolean;
  updatedAt: Date;
  updatedBy: string;
}
