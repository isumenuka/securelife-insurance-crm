import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { fullName, email, phone, age, desiredCoverage, interestedPlanId, notes, preferredAdvisorId } = req.body;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ error: 'Full name, email, and phone are required.' });
    }

    // Auto-select advisor if not specified
    let assignedAdvisorId = preferredAdvisorId;
    if (!assignedAdvisorId) {
      const { data: advisors } = await supabase.from('crm_users').select('id').eq('role', 'Advisor');
      if (advisors && advisors.length > 0) {
        const randomIndex = Math.floor(Math.random() * advisors.length);
        assignedAdvisorId = advisors[randomIndex].id;
      } else {
        assignedAdvisorId = 'usr-adv-1';
      }
    }

    const leadPayload = {
      id: `lead-${Date.now()}`,
      full_name: fullName,
      email,
      phone,
      age: Number(age) || 30,
      desired_coverage: Number(desiredCoverage) || 100000,
      interested_plan_id: interestedPlanId || 'plan-basic',
      status: 'New',
      assigned_advisor_id: assignedAdvisorId,
      notes: notes || 'Submitted via SecureLife public website quote portal.',
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase.from('leads').insert(leadPayload).select();
    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully. An advisor will reach out shortly!',
      lead: data[0]
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
