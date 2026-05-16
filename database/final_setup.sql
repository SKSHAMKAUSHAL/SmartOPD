  -- =========================================================================
  -- COMPLETE SMARTOPD DATABASE SETUP SCRIPT
  -- Consolidated and logically sequenced from previous commands.
  -- Run this in the Supabase SQL Editor.
  -- =========================================================================

  -- =========================================================================
  -- STEP 1: INITIAL SCHEMA CREATION (From Snippet 4)
  -- =========================================================================
  -- Enable UUID extension
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

  -- Profiles table (extends Supabase auth.users)
  CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'RECEPTIONIST' CHECK (role IN ('SUPER_ADMIN', 'DOCTOR', 'RECEPTIONIST')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Departments table
  CREATE TABLE IF NOT EXISTS departments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Doctors table
  CREATE TABLE IF NOT EXISTS doctors (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    specialization TEXT NOT NULL,
    available BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Patients table
  CREATE TABLE IF NOT EXISTS patients (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    token_number INTEGER,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('walk-in', 'appointment')),
    appointment_time TEXT,
    status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'in-progress', 'completed')),
    sms BOOLEAN DEFAULT true,
    whatsapp BOOLEAN DEFAULT true,
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Queue tokens table
  CREATE TABLE IF NOT EXISTS queue_tokens (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    token_number INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'in-progress', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Appointments table
  CREATE TABLE IF NOT EXISTS appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    time_slot TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled', 'no-show')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Audit logs table
  CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    action TEXT NOT NULL,
    performed_by TEXT NOT NULL,
    target TEXT NOT NULL,
    details TEXT,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
  );

  -- Enable Row Level Security
  ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
  ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
  ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
  ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
  ALTER TABLE queue_tokens ENABLE ROW LEVEL SECURITY;
  ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
  ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

  -- Function to handle new user registration
  CREATE OR REPLACE FUNCTION public.handle_new_user()
  RETURNS TRIGGER AS $$
  BEGIN
    INSERT INTO public.profiles (id, name, role)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'name', NEW.email), 'RECEPTIONIST');
    RETURN NEW;
  END;
  $$ LANGUAGE plpgsql SECURITY DEFINER;

  -- Trigger to create profile on user signup
  DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
  CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

  -- Function to update updated_at timestamp
  CREATE OR REPLACE FUNCTION public.update_updated_at_column()
  RETURNS TRIGGER AS $$
  BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
  END;
  $$ LANGUAGE plpgsql;

  -- Trigger for profiles updated_at
  DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
  CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


  -- =========================================================================
  -- STEP 2: SCHEMA UPDATES (From Snippet 8)
  -- =========================================================================
  ALTER TABLE public.doctors 
  ADD COLUMN IF NOT EXISTS auth_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;


  -- =========================================================================
  -- STEP 3: RLS POLICY FIXES (From Snippets 1, 2, 3)
  -- =========================================================================

  -- Profiles Policies
  DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
  CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);

  DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
  CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

  DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
  CREATE POLICY "Admins can view all profiles" ON profiles FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('SUPER_ADMIN', 'DOCTOR', 'RECEPTIONIST'))
  );

  -- Departments Policies
  DROP POLICY IF EXISTS "Public read departments" ON departments;
  CREATE POLICY "Public read departments" ON departments FOR SELECT USING (true);

  DROP POLICY IF EXISTS "Authenticated insert departments" ON departments;
  CREATE POLICY "Authenticated insert departments" ON departments FOR INSERT WITH CHECK (auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated update departments" ON departments;
  CREATE POLICY "Authenticated update departments" ON departments FOR UPDATE USING (auth.role() = 'authenticated');

  -- Doctors Policies
  DROP POLICY IF EXISTS "Public read doctors" ON doctors;
  CREATE POLICY "Public read doctors" ON doctors FOR SELECT USING (true);

  DROP POLICY IF EXISTS "Authenticated insert doctors" ON doctors;
  CREATE POLICY "Authenticated insert doctors" ON doctors FOR INSERT WITH CHECK (auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated update doctors" ON doctors;
  CREATE POLICY "Authenticated update doctors" ON doctors FOR UPDATE USING (auth.role() = 'authenticated');

  -- Patients Policies
  DROP POLICY IF EXISTS "Public insert patients" ON patients;
  CREATE POLICY "Public insert patients" ON patients FOR INSERT WITH CHECK (true);

  DROP POLICY IF EXISTS "Authenticated read patients" ON patients;
  DROP POLICY IF EXISTS "Public read patients" ON patients;
  CREATE POLICY "Public read patients" ON patients FOR SELECT USING (true);

  DROP POLICY IF EXISTS "Authenticated update patients" ON patients;
  CREATE POLICY "Authenticated update patients" ON patients FOR UPDATE USING (auth.role() = 'authenticated');

  -- Queue Tokens Policies
  DROP POLICY IF EXISTS "Authenticated read queue_tokens" ON queue_tokens;
  DROP POLICY IF EXISTS "Public read queue_tokens" ON queue_tokens;
  CREATE POLICY "Public read queue_tokens" ON queue_tokens FOR SELECT USING (true);

  DROP POLICY IF EXISTS "Authenticated insert queue_tokens" ON queue_tokens;
  CREATE POLICY "Authenticated insert queue_tokens" ON queue_tokens FOR INSERT WITH CHECK (auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated update queue_tokens" ON queue_tokens;
  CREATE POLICY "Authenticated update queue_tokens" ON queue_tokens FOR UPDATE USING (auth.role() = 'authenticated');

  -- Appointments Policies
  DROP POLICY IF EXISTS "Authenticated read appointments" ON appointments;
  CREATE POLICY "Authenticated read appointments" ON appointments FOR SELECT USING (auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated insert appointments" ON appointments;
  CREATE POLICY "Authenticated insert appointments" ON appointments FOR INSERT WITH CHECK (auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated update appointments" ON appointments;
  CREATE POLICY "Authenticated update appointments" ON appointments FOR UPDATE USING (auth.role() = 'authenticated');

  -- Audit Logs Policies
  DROP POLICY IF EXISTS "Authenticated read audit_logs" ON audit_logs;
  CREATE POLICY "Authenticated read audit_logs" ON audit_logs FOR SELECT USING (auth.role() = 'authenticated');

  DROP POLICY IF EXISTS "Authenticated insert audit_logs" ON audit_logs;
  CREATE POLICY "Authenticated insert audit_logs" ON audit_logs FOR INSERT WITH CHECK (auth.role() = 'authenticated');


  -- =========================================================================
  -- STEP 4: SEED DATA (From Snippets 5, 6, 7, 8)
  -- =========================================================================

  -- Insert departments
  INSERT INTO public.departments (name, description) VALUES
    ('Pediatrics', 'Child healthcare'),
    ('Neurology', 'Brain and nervous system'),
    ('General Medicine', 'Standard checkups'),
    ('Cardiology', 'Heart and cardiovascular care')
  ON CONFLICT (name) DO NOTHING;

  -- Insert doctors
  -- Note: Ensure users are already created in auth.users if you want auth_user_id to be set correctly.
  INSERT INTO public.doctors (name, department_id, specialization, available, auth_user_id) 
  VALUES 
    -- Uncomment these if you create doctor2@hospital.com and doctor3@hospital.com
    /*
    (
      'Dr. Alice Smith', 
      (SELECT id FROM public.departments WHERE name = 'Pediatrics' LIMIT 1), 
      'Pediatrician', 
      true,
      (SELECT id FROM auth.users WHERE email = 'doctor3@hospital.com' LIMIT 1)
    ),
    (
      'Dr. Robert Brown', 
      (SELECT id FROM public.departments WHERE name = 'Neurology' LIMIT 1), 
      'Neurologist', 
      true,
      (SELECT id FROM auth.users WHERE email = 'doctor2@hospital.com' LIMIT 1)
    ),
    */
    (
      'Dr. John Doe', 
      (SELECT id FROM public.departments WHERE name = 'Cardiology' LIMIT 1), 
      'Cardiologist', 
      true,
      (SELECT id FROM auth.users WHERE email = 'doctor@hospital.com' LIMIT 1)
    );


  -- =========================================================================
  -- STEP 5: ASSIGN USER ROLES (From Snippets 9, 10)
  -- NOTE: Users MUST have signed up first for these to work.
  -- =========================================================================

  -- Make a user a SUPER_ADMIN
  -- UPDATE public.profiles SET role = 'SUPER_ADMIN' WHERE id = (SELECT id FROM auth.users WHERE email = 'admin@hospital.com');

  -- Make users DOCTORS
  -- UPDATE public.profiles SET role = 'DOCTOR' WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor@hospital.com');
  -- UPDATE public.profiles SET role = 'DOCTOR' WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor2@hospital.com');
  -- UPDATE public.profiles SET role = 'DOCTOR' WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor3@hospital.com');

  -- Make a user a RECEPTIONIST
  -- UPDATE public.profiles SET role = 'RECEPTIONIST' WHERE id = (SELECT id FROM auth.users WHERE email = 'receptionist@hospital.com');
