# FarmEquip Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your credentials:

```bash
cp .env.local.example .env.local
```

### 3. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Get your credentials from Settings → API
3. Add them to `.env.local`

### 4. Initialize Database

Run the SQL schema in Supabase SQL Editor:
```sql
-- Copy contents from scripts/01-init-database.sql
```

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## Test Accounts

- **Admin**: admin@farmequip.com (password: Test@123456)
- **Farmer**: farmer@farmequip.com (password: Test@123456)
- **Owner**: owner@farmequip.com (password: Test@123456)

## Test Payment

**Stripe Test Card**: 4242 4242 4242 4242
- Any expiry date in the future
- Any 3-digit CVC

## Common Issues

### "Supabase API key not found"
- Check `.env.local` file exists
- Verify NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set

### "Database connection failed"
- Verify Supabase project is active
- Check network connectivity

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```

## Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

## Architecture

- **Frontend**: Next.js 16+ (React 19)
- **Backend**: Serverless API Routes
- **Database**: PostgreSQL (Supabase)
- **Auth**: Supabase Auth
- **Styling**: Tailwind CSS + shadcn/ui

## Project Structure

```
farmequip/
├── app/              # Next.js App Router
├── components/ui/    # Reusable Components
├── lib/             # Utilities & Helpers
├── scripts/         # Database schemas
├── public/          # Static files
└── types/           # TypeScript types
