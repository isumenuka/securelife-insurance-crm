import { InsurancePlan, Lead, User } from '../types';

export const INITIAL_PLANS: InsurancePlan[] = [
  {
    id: 'plan-basic',
    name: 'SecureLife Starter',
    tier: 'Basic',
    tagline: 'Essential financial protection for individuals starting their coverage journey.',
    monthlyPremium: 45,
    maxCoverage: 100000,
    minAge: 18,
    maxAge: 55,
    policyTermYears: 10,
    features: [
      'Pure term life coverage up to $100,000',
      'Fixed monthly premiums guaranteed for 10 years',
      'Accidental death benefits included',
      'Simple online claim settlement'
    ]
  },
  {
    id: 'plan-gold',
    name: 'SecureLife Care Gold',
    tier: 'Gold',
    tagline: 'Comprehensive family protection with critical illness shield and savings-linked growth.',
    monthlyPremium: 120,
    maxCoverage: 350000,
    minAge: 21,
    maxAge: 60,
    policyTermYears: 20,
    popular: true,
    features: [
      'High protection cover up to $350,000',
      'Critical illness rider covering 25 major conditions',
      'Annual bonus additions & savings cash back',
      'Dedicated family insurance advisor assigned'
    ]
  },
  {
    id: 'plan-premium',
    name: 'SecureLife Legacy Premium',
    tier: 'Premium',
    tagline: 'Top-tier estate protection, global health coverage, and maximum wealth transfer.',
    monthlyPremium: 280,
    maxCoverage: 1000000,
    minAge: 25,
    maxAge: 65,
    policyTermYears: 30,
    features: [
      'Estate protection coverage up to $1,000,000+',
      'Worldwide critical illness & medical emergency cover',
      'Flexible premium payment terms & withdrawal options',
      'VIP concierge claims processing & tax planning guidance'
    ]
  }
];

export const INITIAL_USERS: User[] = [
  { id: 'usr-admin-1', name: 'Sarah Jenkins', email: 'sarah.j@securelife.com', role: 'Admin', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
  { id: 'usr-adv-1', name: 'David Miller', email: 'david.m@securelife.com', role: 'Advisor', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
  { id: 'usr-adv-2', name: 'Elena Rostova', email: 'elena.r@securelife.com', role: 'Advisor', avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150' },
  { id: 'usr-adv-3', name: 'James Wilson', email: 'james.w@securelife.com', role: 'Advisor', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-101',
    fullName: 'Robert Chen',
    email: 'robert.chen@techglobal.com',
    phone: '+1 (555) 234-5678',
    age: 34,
    desiredCoverage: 300000,
    interestedPlanId: 'plan-gold',
    status: 'Quote Sent',
    assignedAdvisorId: 'usr-adv-1',
    notes: 'Interested in 20-year term with critical illness coverage.',
    createdAt: '2026-08-10T14:30:00Z'
  },
  {
    id: 'lead-102',
    fullName: 'Amanda Vance',
    email: 'amanda.vance@vancecreative.org',
    phone: '+1 (555) 876-5432',
    age: 28,
    desiredCoverage: 100000,
    interestedPlanId: 'plan-basic',
    status: 'New',
    assignedAdvisorId: 'usr-adv-2',
    notes: 'Submitted quote request from public website.',
    createdAt: '2026-08-12T09:15:00Z'
  },
  {
    id: 'lead-103',
    fullName: 'Marcus Sterling',
    email: 'm.sterling@sterlingholdings.com',
    phone: '+1 (555) 998-1122',
    age: 48,
    desiredCoverage: 1000000,
    interestedPlanId: 'plan-premium',
    status: 'Underwriting',
    assignedAdvisorId: 'usr-adv-3',
    notes: 'High net worth client looking for legacy coverage & estate tax planning.',
    createdAt: '2026-08-08T11:00:00Z'
  },
  {
    id: 'lead-104',
    fullName: 'Sophia Martinez',
    email: 'sophia.m@martinezventures.net',
    phone: '+1 (555) 443-8899',
    age: 41,
    desiredCoverage: 350000,
    interestedPlanId: 'plan-gold',
    status: 'Enrolled',
    assignedAdvisorId: 'usr-adv-1',
    notes: 'Policy activated! Premium payment set up on monthly auto-pay.',
    createdAt: '2026-08-01T16:20:00Z'
  },
  {
    id: 'lead-105',
    fullName: 'Daniel Kim',
    email: 'daniel.kim@apexlogistics.io',
    phone: '+1 (555) 332-9900',
    age: 31,
    desiredCoverage: 100000,
    interestedPlanId: 'plan-basic',
    status: 'Contacted',
    assignedAdvisorId: 'usr-adv-2',
    notes: 'Initial consultation scheduled for tomorrow morning.',
    createdAt: '2026-08-13T08:00:00Z'
  }
];
