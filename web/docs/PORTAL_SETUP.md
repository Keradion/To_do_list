# Student portal setup

## 1. Create a Supabase project
1. Go to https://supabase.com and create a project.
2. Copy **Project URL**, **anon key**, and **service_role key** into `web/.env.local` (see `.env.example`).

## 2. Run the database migration
In Supabase → **SQL Editor**, paste and run:

`web/supabase/migrations/001_student_portal.sql`

If Realtime complains that `invite_links` is already in the publication, ignore that line and continue.

## 3. Auth settings
In Supabase → **Authentication** → **Providers** → Email:
- Enable Email

You do **not** need Supabase “Confirm email” emails for students anymore.  
Invite + verification codes are sent through **Brevo**, so you avoid Supabase’s email rate limit.

(Optional) You can turn **Confirm email** off in Auth settings to avoid confusion.

## 4. Create the first admin
1. In Supabase → **Authentication** → **Users**, add a user with your admin email/password  
   **or** register once via the UI then promote:
2. In SQL Editor:

```sql
update public.profiles
set role = 'admin'
where email = 'you@linguatesting.com';
```

## Invite emails (Brevo)
1. In Brevo → **SMTP & API** → copy your **API key**
2. Add a verified sender (or use one already verified)
3. Add to `web/.env.local`:

```env
BREVO_API_KEY=xkeysib-xxxxxxxx
BREVO_FROM_EMAIL=Lingua <hello@linguatesting.com>
```

4. Restart `npm run dev`

Without `BREVO_API_KEY`, invites are still created and you can **Copy link** from admin.

## Services & requests
1. Run `web/supabase/migrations/003_services_requests.sql` in the SQL Editor
2. Admin → **Services**: set names, prices (ETB), active/hidden
3. Admin → **Requests**: approve / complete / reject student requests
4. Student → **Request services**: multi-select services, see line prices + total, submit

Starter services are seeded (prep, purchase, exam room, Lingua package). Edit prices anytime.

