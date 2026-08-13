import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json({ success: true, leads: data });
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const lead = req.body;
      const dbPayload = {
        id: lead.id,
        full_name: lead.fullName || lead.full_name,
        email: lead.email,
        phone: lead.phone,
        age: lead.age,
        desired_coverage: lead.desiredCoverage || lead.desired_coverage,
        interested_plan_id: lead.interestedPlanId || lead.interested_plan_id || null,
        status: lead.status || 'New',
        assigned_advisor_id: lead.assignedAdvisorId || lead.assigned_advisor_id || 'usr-adv-1',
        notes: lead.notes || null,
        created_at: lead.createdAt || lead.created_at || new Date().toISOString()
      };

      const { data, error } = await supabase.from('leads').upsert(dbPayload).select();
      if (error) throw error;
      return res.status(200).json({ success: true, lead: data[0] });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'Missing lead id' });

      const { error } = await supabase.from('leads').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ success: true, message: 'Lead deleted' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
