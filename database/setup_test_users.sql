-- =========================================================================
-- SMARTOPD TEST USERS SETUP SCRIPT
-- Run this in Supabase SQL Editor after creating users via the console
-- =========================================================================

-- IMPORTANT: Before running this script:
-- 1. Create these users in Supabase Console > Authentication > Users:
--    - admin@hospital.com (password: Admin@123456)
--    - doctor@hospital.com (password: Doctor@123456)
--    - reception@hospital.com (password: Reception@123456)
-- 2. Then run this script to assign their roles

-- =========================================================================
-- ASSIGN ROLES TO TEST USERS
-- =========================================================================

-- Super Admin
UPDATE public.profiles 
SET role = 'SUPER_ADMIN' 
WHERE id = (SELECT id FROM auth.users WHERE email = 'admin@hospital.com' LIMIT 1);

-- Doctor
UPDATE public.profiles 
SET role = 'DOCTOR' 
WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor@hospital.com' LIMIT 1);

-- Receptionist
UPDATE public.profiles 
SET role = 'RECEPTIONIST' 
WHERE id = (SELECT id FROM auth.users WHERE email = 'reception@hospital.com' LIMIT 1);

-- =========================================================================
-- VERIFY USERS WERE CREATED (Query to check)
-- =========================================================================
-- Uncomment and run this to verify:
-- SELECT u.email, p.name, p.role 
-- FROM auth.users u 
-- JOIN public.profiles p ON u.id = p.id 
-- WHERE u.email IN ('admin@hospital.com', 'doctor@hospital.com', 'reception@hospital.com');
