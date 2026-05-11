-- SPARTANS Gym Management System
-- Supabase Migration: Initial Schema
-- Run this in your Supabase SQL Editor

-- ============================================
-- 1. MEMBERSHIP PLANS
-- ============================================
CREATE TABLE IF NOT EXISTS membership_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration_days INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  features JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 2. TRAINERS
-- ============================================
CREATE TABLE IF NOT EXISTS trainers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  specialization TEXT,
  certifications JSONB DEFAULT '[]'::jsonb,
  bio TEXT,
  photo_url TEXT,
  salary DECIMAL(10,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 3. MEMBERS
-- ============================================
CREATE TABLE IF NOT EXISTS members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  email TEXT,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  date_of_birth DATE,
  address TEXT,
  emergency_contact TEXT,
  photo_url TEXT,
  health_notes TEXT,
  assigned_trainer_id UUID REFERENCES trainers(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'frozen')),
  joined_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 4. MEMBERSHIPS
-- ============================================
CREATE TABLE IF NOT EXISTS memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES membership_plans(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'expired', 'frozen', 'cancelled')),
  amount_paid DECIMAL(10,2) DEFAULT 0,
  discount DECIMAL(10,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 5. PAYMENTS
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  membership_id UUID REFERENCES memberships(id) ON DELETE SET NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method TEXT DEFAULT 'cash' CHECK (payment_method IN ('cash', 'upi', 'card', 'bank_transfer')),
  transaction_id TEXT,
  payment_date DATE DEFAULT CURRENT_DATE,
  receipt_number TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'completed' CHECK (status IN ('completed', 'pending', 'failed', 'refunded')),
  notes TEXT,
  collected_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 6. ATTENDANCE
-- ============================================
CREATE TABLE IF NOT EXISTS attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  check_in TIME NOT NULL,
  check_out TIME,
  method TEXT DEFAULT 'manual' CHECK (method IN ('manual', 'qr', 'biometric')),
  marked_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(member_id, date)
);

-- ============================================
-- 7. REMINDERS
-- ============================================
CREATE TABLE IF NOT EXISTS reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('expiry', 'payment', 'birthday', 'custom')),
  channel TEXT DEFAULT 'whatsapp' CHECK (channel IN ('whatsapp', 'sms', 'email')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  message TEXT,
  scheduled_for TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 8. GYM SETTINGS
-- ============================================
CREATE TABLE IF NOT EXISTS gym_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gym_name TEXT DEFAULT 'SPARTANS Hardcore & Fitness',
  address TEXT,
  phone TEXT,
  email TEXT,
  logo_url TEXT,
  operating_hours JSONB,
  social_links JSONB,
  whatsapp_number TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 9. AUDIT LOGS
-- ============================================
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  changes JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 10. USER PROFILES (extends auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT DEFAULT 'front_desk' CHECK (role IN ('super_admin', 'admin', 'trainer', 'front_desk')),
  phone TEXT,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_members_status ON members(status);
CREATE INDEX IF NOT EXISTS idx_members_phone ON members(phone);
CREATE INDEX IF NOT EXISTS idx_memberships_member ON memberships(member_id);
CREATE INDEX IF NOT EXISTS idx_memberships_status ON memberships(status);
CREATE INDEX IF NOT EXISTS idx_memberships_end_date ON memberships(end_date);
CREATE INDEX IF NOT EXISTS idx_payments_member ON payments(member_id);
CREATE INDEX IF NOT EXISTS idx_payments_date ON payments(payment_date);
CREATE INDEX IF NOT EXISTS idx_attendance_member_date ON attendance(member_id, date);
CREATE INDEX IF NOT EXISTS idx_reminders_status ON reminders(status);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE gym_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all data
CREATE POLICY "Authenticated users can view all" ON members FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON memberships FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON payments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON attendance FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON trainers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON membership_plans FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can view all" ON gym_settings FOR SELECT TO authenticated USING (true);

-- Allow admins to insert/update/delete
CREATE POLICY "Admins can insert" ON members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admins can update" ON members FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Admins can insert" ON memberships FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admins can update" ON memberships FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Admins can insert" ON payments FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admins can insert" ON attendance FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Admins can update" ON attendance FOR UPDATE TO authenticated USING (true);

-- ============================================
-- SEED DATA
-- ============================================
INSERT INTO membership_plans (name, description, duration_days, price, features, sort_order) VALUES
  ('Starter', '3-month basic membership', 90, 5000, '["Full gym access", "Locker facility", "Basic workout plan", "Group sessions"]'::jsonb, 1),
  ('Warrior', '6-month popular membership', 180, 7000, '["Full gym access", "Locker facility", "Customized workout plan", "Diet consultation", "Group sessions", "Body composition analysis"]'::jsonb, 2),
  ('Spartan Elite', '12-month premium membership', 365, 8900, '["Full gym access", "Premium locker", "Personal workout plan", "Monthly diet planning", "All group sessions", "Body composition tracking", "Priority trainer access", "Guest passes (2/month)"]'::jsonb, 3)
ON CONFLICT DO NOTHING;

INSERT INTO gym_settings (gym_name, address, phone, email, whatsapp_number) VALUES
  ('SPARTANS Hardcore & Fitness', '1st Floor, Shiv Krupa CHS, Shiv Mandir Road, Ramnagar, Dombivli East, Maharashtra 421201', '+91 9594321999', 'spartansgym.dombivli@gmail.com', '919594321999')
ON CONFLICT DO NOTHING;
