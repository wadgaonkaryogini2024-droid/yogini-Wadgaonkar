export type UserRole = 'student' | 'employer' | 'admin';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface NotificationPreferences {
  emailAlerts: boolean;
  newJobs: boolean;
  applicationUpdates: boolean;
  marketingEmails: boolean;
  frequency: 'daily' | 'weekly' | 'instant';
}

export interface StudentProfile {
  userId: string;
  phone?: string;
  location?: string;
  skills: string[];
  education?: string;
  resumeUrl?: string;
  portfolioLinks: string[];
  bio?: string;
  notificationPreferences?: NotificationPreferences;
}

export interface Company {
  id: string;
  ownerId: string;
  name: string;
  website?: string;
  industry?: string;
  description?: string;
  logoUrl?: string;
  isApproved: boolean;
}

export type JobType = 'internship' | 'full-time' | 'part-time' | 'remote' | 'entry-level';

export interface Job {
  id: string;
  companyId: string;
  employerId: string;
  title: string;
  description: string;
  jobType: JobType;
  location: string;
  salary?: string;
  skillsRequired: string[];
  createdAt: string;
  status: 'active' | 'closed';
}

export type ApplicationStatus = 'pending' | 'reviewed' | 'interviewing' | 'hired' | 'rejected';

export interface Application {
  id: string;
  jobId: string;
  studentId: string;
  resumeUrl: string;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface SavedJob {
  id: string;
  userId: string;
  jobId: string;
  savedAt: string;
}
