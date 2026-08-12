export type PlanTier = 'Basic' | 'Gold' | 'Premium';

export interface InsurancePlan {
  id: string;
  name: string;
  tier: PlanTier;
  tagline: string;
  monthlyPremium: number;
  maxCoverage: number;
  minAge: number;
  maxAge: number;
  policyTermYears: number;
  features: string[];
  popular?: boolean;
}

export type LeadStatus = 'New' | 'Contacted' | 'Quote Sent' | 'Underwriting' | 'Enrolled' | 'Closed Lost';

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  age: number;
  desiredCoverage: number;
  interestedPlanId?: string;
  status: LeadStatus;
  assignedAdvisorId: string;
  notes?: string;
  createdAt: string;
}

export type UserRole = 'Admin' | 'Advisor' | 'Customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}
