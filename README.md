# GLL Motors (Next.js + Supabase)

1. Create a Supabase project. In **SQL Editor** run `supabase/schema.sql`, then (optional sample cars) `supabase/seed.sql`.
2. **Authentication > Providers > Email**: turn OFF "Allow new users to sign up". Then **Authentication > Users > Add user** (your admin email + password).
3. Fill `.env.local` (copy of `.env.local.example`) with your project URL and anon key.
4. `npm run dev` then open http://localhost:3000 and http://localhost:3000/admin
5. Optional: `npm run import` pulls your current WordPress cars (best effort, see scripts/import-wp.mjs).
6. Deploy: push to GitHub, import in Vercel, add the same env vars (without the service role key), set the domain.
