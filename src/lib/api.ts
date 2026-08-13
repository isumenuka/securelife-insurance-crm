import { InsurancePlan, Lead, LeadStatus, User } from '../types';
import { supabase } from './supabase';

// Helper to map DB row to InsurancePlan interface
const mapDbToPlan = (row: any): InsurancePlan => ({
  id: row.id,
  name: row.name,
  tier: row.tier,
  tagline: row.tagline,
  monthlyPremium: Number(row.monthly_premium),
  maxCoverage: Number(row.max_coverage),
  minAge: Number(row.min_age),
  maxAge: Number(row.max_age),
  policyTermYears: Number(row.policy_term_years),
  features: Array.isArray(row.features) ? row.features : (typeof row.features === 'string' ? JSON.parse(row.features) : []),
  popular: row.popular || false
});

// Helper to map InsurancePlan interface to DB row
const mapPlanToDb = (plan: InsurancePlan) => ({
  id: plan.id,
  name: plan.name,
  tier: plan.tier,
  tagline: plan.tagline,
  monthly_premium: plan.monthlyPremium,
  max_coverage: plan.maxCoverage,
  min_age: plan.minAge,
  max_age: plan.maxAge,
  policy_term_years: plan.policyTermYears,
  features: JSON.stringify(plan.features),
  popular: plan.popular || false
});

// Helper to map DB row to Lead interface
const mapDbToLead = (row: any): Lead => ({
  id: row.id,
  fullName: row.full_name,
  email: row.email,
  phone: row.phone,
  age: Number(row.age),
  desiredCoverage: Number(row.desired_coverage),
  interestedPlanId: row.interested_plan_id || undefined,
  status: row.status as LeadStatus,
  assignedAdvisorId: row.assigned_advisor_id || 'usr-adv-1',
  notes: row.notes || '',
  createdAt: row.created_at || new Date().toISOString()
});

// Helper to map Lead interface to DB row
const mapLeadToDb = (lead: Lead) => ({
  id: lead.id,
  full_name: lead.fullName,
  email: lead.email,
  phone: lead.phone,
  age: lead.age,
  desired_coverage: lead.desiredCoverage,
  interested_plan_id: lead.interestedPlanId || null,
  status: lead.status,
  assigned_advisor_id: lead.assignedAdvisorId || null,
  notes: lead.notes || null,
  created_at: lead.createdAt
});

// Helper to map DB row to User interface
const mapDbToUser = (row: any): User => ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  avatarUrl: row.avatar_url || undefined
});

// ── API Methods ─────────────────────────────────────────────────────────────

export async function fetchPlans(): Promise<InsurancePlan[]> {
  try {
    const { data, error } = await supabase
      .from('insurance_plans')
      .select('*')
      .order('monthly_premium', { ascending: true });

    if (error || !data) {
      console.warn('Supabase fetchPlans warning:', error);
      return [];
    }

    return data.map(mapDbToPlan);
  } catch (err) {
    console.error('Error fetching plans from DB:', err);
    return [];
  }
}

export async function savePlanApi(plan: InsurancePlan): Promise<boolean> {
  try {
    const dbPayload = mapPlanToDb(plan);
    const { error } = await supabase.from('insurance_plans').upsert(dbPayload);
    if (error) {
      console.error('Error upserting plan in DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Save plan exception:', err);
    return false;
  }
}

export async function deletePlanApi(planId: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('insurance_plans').delete().eq('id', planId);
    if (error) {
      console.error('Error deleting plan in DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Delete plan exception:', err);
    return false;
  }
}

export async function fetchLeads(): Promise<Lead[]> {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.warn('Supabase fetchLeads warning:', error);
      return [];
    }

    return data.map(mapDbToLead);
  } catch (err) {
    console.error('Error fetching leads from DB:', err);
    return [];
  }
}

export async function saveLeadApi(lead: Lead): Promise<boolean> {
  try {
    const dbPayload = mapLeadToDb(lead);
    const { error } = await supabase.from('leads').upsert(dbPayload);
    if (error) {
      console.error('Error upserting lead in DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Save lead exception:', err);
    return false;
  }
}

export async function updateLeadStatusApi(leadId: string, status: LeadStatus): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('leads')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', leadId);

    if (error) {
      console.error('Error updating lead status in DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Update lead status exception:', err);
    return false;
  }
}

export async function assignAdvisorApi(leadId: string, advisorId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('leads')
      .update({ assigned_advisor_id: advisorId, updated_at: new Date().toISOString() })
      .eq('id', leadId);

    if (error) {
      console.error('Error assigning advisor in DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Assign advisor exception:', err);
    return false;
  }
}

export async function deleteLeadApi(leadId: string): Promise<boolean> {
  try {
    const { error } = await supabase.from('leads').delete().eq('id', leadId);
    if (error) {
      console.error('Error deleting lead in DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Delete lead exception:', err);
    return false;
  }
}

export async function fetchUsers(): Promise<User[]> {
  try {
    const { data, error } = await supabase
      .from('crm_users')
      .select('*')
      .order('name', { ascending: true });

    if (error || !data) {
      console.warn('Supabase fetchUsers warning:', error);
      return [];
    }

    return data.map(mapDbToUser);
  } catch (err) {
    console.error('Error fetching users from DB:', err);
    return [];
  }
}

export async function saveUserApi(user: User): Promise<boolean> {
  try {
    const dbPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar_url: user.avatarUrl || null
    };

    const { error } = await supabase.from('crm_users').upsert(dbPayload);
    if (error) {
      console.error('Error saving user to DB:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Save user exception:', err);
    return false;
  }
}
