import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase.from('crm_users').select('*').order('name', { ascending: true });
      if (error) throw error;
      return res.status(200).json({ success: true, users: data });
    }

    if (req.method === 'POST') {
      const user = req.body;
      const dbPayload = {
        id: user.id || `usr-${Date.now()}`,
        name: user.name,
        email: user.email,
        role: user.role || 'Advisor',
        avatar_url: user.avatarUrl || user.avatar_url || null
      };

      const { data, error } = await supabase.from('crm_users').upsert(dbPayload).select();
      if (error) throw error;
      return res.status(200).json({ success: true, user: data[0] });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
