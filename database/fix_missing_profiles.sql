INSERT INTO public.profiles (id, name, role)
SELECT u.id, u.email, 'RECEPTIONIST'
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

UPDATE public.profiles 
SET role = 'SUPER_ADMIN', name = 'Admin User'
WHERE id = (SELECT id FROM auth.users WHERE email = 'admin@hospital.com' LIMIT 1);

UPDATE public.profiles 
SET role = 'DOCTOR', name = 'Dr. John Doe'
WHERE id = (SELECT id FROM auth.users WHERE email = 'doctor@hospital.com' LIMIT 1);

UPDATE public.profiles 
SET role = 'RECEPTIONIST', name = 'Reception Staff'
WHERE id = (SELECT id FROM auth.users WHERE email = 'reception@hospital.com' LIMIT 1);
