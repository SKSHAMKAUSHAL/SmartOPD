UPDATE public.profiles SET role = 'SUPER_ADMIN' WHERE id = (SELECT id FROM auth.users WHERE email = 'admin@hospital.com' LIMIT 1);

UPDATE public.profiles SET role = 'DOCTOR' WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor@hospital.com' LIMIT 1);

UPDATE public.profiles SET role = 'DOCTOR' WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor2@hospital.com' LIMIT 1);

UPDATE public.profiles SET role = 'DOCTOR' WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor3@hospital.com' LIMIT 1);

UPDATE public.profiles SET role = 'RECEPTIONIST' WHERE id = (SELECT id FROM auth.users WHERE email = 'receptionist@hospital.com' LIMIT 1);
