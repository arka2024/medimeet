# Supabase Database Setup for MediMeet

## Current Issue
Authentication to your Supabase database is failing. This could be because:
1. The password might be incorrect
2. The password might need to be reset
3. There might be connection restrictions

## Solution: Reset Your Database Password

### Step 1: Reset Database Password
1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/prqcwxsqdtskoggzktdg
2. Click on **Settings** (gear icon) in the left sidebar
3. Click on **Database**
4. Scroll down to find **"Database Password"** section
5. Click **"Reset Database Password"**
6. **Copy the new password** (you won't be able to see it again!)

### Step 2: Update .env.local File
After resetting the password, update your `.env.local` file:

```bash
# Replace NEW_PASSWORD with the password you just copied
DATABASE_URL="postgresql://postgres:NEW_PASSWORD@db.prqcwxsqdtskoggzktdg.supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:NEW_PASSWORD@db.prqcwxsqdtskoggzktdg.supabase.co:5432/postgres"
```

### Step 3: Push Database Schema
Run these commands in PowerShell:

```powershell
cd c:\Users\Arkabrata\Downloads\medimeet-main\medimeet-main
npx prisma db push
```

This will create all the necessary tables in your Supabase database.

### Step 4: Start Development Server
```powershell
npm run dev
```

## Alternative: Use Supabase Connection Pooler

For better performance in production, use the connection pooler:

```bash
# Pooled connection (for app runtime)
DATABASE_URL="postgresql://postgres.prqcwxsqdtskoggzktdg:YOUR_PASSWORD@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Direct connection (for migrations)
DIRECT_URL="postgresql://postgres:YOUR_PASSWORD@db.prqcwxsqdtskoggzktdg.supabase.co:5432/postgres"
```

## Current Configuration

Your Supabase project details:
- **Project Ref**: prqcwxsqdtskoggzktdg
- **Region**: AWS AP Southeast 2 (Sydney)
- **Database Host**: db.prqcwxsqdtskoggzktdg.supabase.co
- **Pool Host**: aws-1-ap-southeast-2.pooler.supabase.com
- **Port**: 5432 (direct), 6543 (pooled)
- **Database Name**: postgres
- **User**: postgres

## Tables That Will Be Created

Once the schema is pushed, these tables will be created:
- `User` - Stores all users (patients, doctors, admins)
- `Appointment` - Stores appointments with video session info
- `Availability` - Doctor availability slots
- `CreditTransaction` - Credit purchases and usage
- `Payout` - Doctor payout requests

## Troubleshooting

### If you still get authentication errors:
1. Double-check the password was copied correctly (no extra spaces)
2. Make sure you're using the postgres user (not your email)
3. Try accessing Supabase SQL Editor to verify your credentials work

### Check connection in Supabase:
1. Go to SQL Editor in your Supabase dashboard
2. Run: `SELECT current_database(), current_user;`
3. If this works, your credentials are correct

## Next Steps After Successful Connection

1. ✅ Database schema pushed
2. ✅ Tables created
3. ✅ Start development server
4. ✅ Sign in with Clerk
5. ✅ Complete onboarding to create your first user in the database

Your application will then be fully functional with:
- User authentication (Clerk)
- Database storage (Supabase)
- All features working!
