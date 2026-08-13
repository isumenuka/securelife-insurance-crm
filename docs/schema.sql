-- SecureLife Insurance PLC — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor or migration pipeline

-- 1. Create insurance_plans table
CREATE TABLE IF NOT EXISTS public.insurance_plans (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    tier TEXT NOT NULL CHECK (tier IN ('Basic', 'Gold', 'Premium')),
    tagline TEXT NOT NULL,
    monthly_premium NUMERIC NOT NULL,
    max_coverage NUMERIC NOT NULL,
    min_age INT NOT NULL,
    max_age INT NOT NULL,
    policy_term_years INT NOT NULL,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create crm_users table
CREATE TABLE IF NOT EXISTS public.crm_users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('Admin', 'Advisor', 'Customer')),
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create leads table
CREATE TABLE IF NOT EXISTS public.leads (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    age INT NOT NULL,
    desired_coverage NUMERIC NOT NULL,
    interested_plan_id TEXT REFERENCES public.insurance_plans(id) ON DELETE SET NULL,
    status TEXT NOT NULL CHECK (status IN ('New', 'Contacted', 'Quote Sent', 'Underwriting', 'Enrolled', 'Closed Lost')),
    assigned_advisor_id TEXT REFERENCES public.crm_users(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS and public policies for API/Anon access
ALTER TABLE public.insurance_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anon all insurance_plans" ON public.insurance_plans;
CREATE POLICY "Allow anon all insurance_plans" ON public.insurance_plans FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon all crm_users" ON public.crm_users;
CREATE POLICY "Allow anon all crm_users" ON public.crm_users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon all leads" ON public.leads;
CREATE POLICY "Allow anon all leads" ON public.leads FOR ALL USING (true) WITH CHECK (true);
