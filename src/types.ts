/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type JobCategory = 'IT' | 'Government' | 'Private' | 'WFH' | 'Part Time' | 'Fresher';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  experience: string;
  category: JobCategory;
  description: string;
  skills: string[];
  qualification: string;
  contact: string;
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  candidateUid: string;
  fullName: string;
  email: string;
  mobile: string;
  whatsapp: string;
  dob: string;
  address: string;
  education: string;
  experienceDetails: string;
  resumeUrl?: string;
  photoUrl?: string;
  certificateUrl?: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  submittedAt: string;
}

export interface UserAccount {
  uid: string;
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  savedJobs: string[];
}
