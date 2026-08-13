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
      const { data, error } = await supabase.from('insurance_plans').select('*').order('monthly_premium', { ascending: true });
      if (error) throw error;
      return res.status(200).json({ success: true, plans: data });
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const plan = req.body;
      const dbPayload = {
        id: plan.id,
        name: plan.name,
        tier: plan.tier,
        tagline: plan.tagline,
        monthly_premium: plan.monthlyPremium || plan.monthly_premium,
        max_coverage: plan.maxCoverage || plan.max_coverage,
        min_age: plan.minAge || plan.min_age,
        max_age: plan.maxAge || plan.max_age,
        policy_term_years: plan.policyTermYears || plan.policy_term_years,
        features: JSON.stringify(plan.features || []),
        popular: plan.popular || false
      };

      const { data, error } = await supabase.from('insurance_plans').upsert(dbPayload).select();
      if (error) throw error;
      return res.status(200).json({ success: true, plan: data[0] });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'Missing plan id' });

      const { error } = await supabase.from('insurance_plans').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ success: true, message: 'Plan deleted' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
