# FarmEquip - Quick Start Guide

## Getting Started in 5 Minutes

### 1. Clone & Setup
```bash
git clone <your-repo>
cd farmequip
npm install
```

### 2. Environment Setup
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Database Setup
1. Go to Supabase Dashboard
2. Open SQL Editor
3. Paste contents of `scripts/01-init-database.sql`
4. Execute

### 4. Run
```bash
npm run dev
```

### 5. Access
Open `http://localhost:3000`

---

## User Flows

### As a Farmer (Renter)
1. Sign up with email
2. Go to Equipment → Browse
3. Filter by category/location
4. Click equipment card
5. Click "Book This Equipment"
6. Select rental type and dates
7. Review pricing
8. Complete payment
9. Track equipment via GPS
10. Rate after rental

### As an Equipment Owner
1. Sign up as "Equipment Owner"
2. Go to Dashboard
3. Click "Add Equipment"
4. Fill details (name, category, pricing)
5. Set location coordinates
6. Add pricing rates
7. Submit
8. Equipment appears in discovery
9. Receive booking requests
10. View rental payments

### As an Admin
1. Login with admin account
2. Navigate to `/admin/dashboard`
3. View platform statistics
4. Manage disputes
5. Monitor users
6. Review payments
7. Handle escalations

---

## Common Tasks

### Add Equipment
```
Dashboard → Add Equipment 
  → Fill form 
  → Submit 
  → View in Equipment Discovery
```

### Book Equipment
```
Equipment → Search/Browse 
  → Click Equipment 
  → Book This Equipment 
  → Select Type & Date 
  → Pay 
  → Confirmed
```

### Message User
```
Messages → Select User 
  → Type message 
  → Send
```

### View GPS Location
```
Active Booking 
  → See location on map 
  → Real-time updates
```

### Rate Equipment
```
Completed Booking 
  → Leave Rating 
  → Add Review 
  → Submit
```

---

## Troubleshooting

### Issue: "Supabase API key not found"
**Solution:** Check `.env.local` file exists and has correct keys

### Issue: "Database connection failed"
**Solution:** Verify Supabase project is active and credentials are correct

### Issue: "Payment failed"
**Solution:** 
- For testing use: 4242 4242 4242 4242
- Ensure card details are correct
- Check Stripe keys in env

### Issue: "GPS not showing"
**Solution:**
- Enable GPS during booking
- Check coordinates format
- Allow location permission

### Issue: "Port 3000 already in use"
**Solution:** `npm run dev -- -p 3001`

---

## Key Credentials

| Role | Email | Password | Access |
|------|-------|----------|--------|
| Admin | admin@farmequip.com | Test@123456 | /admin/dashboard |
| Farmer | farmer@test.com | Test@123456 | Equipment browsing |
| Owner | owner@test.com | Test@123456 | Equipment listing |

---

## File Changes Quick Reference

### To Add a New Page
1. Create folder in `app/`
2. Add `page.tsx`
3. Add navigation link
4. Done!

### To Add a Database Table
1. Edit `scripts/01-init-database.sql`
2. Add CREATE TABLE statement
3. Run in Supabase SQL Editor
4. Update `types/index.ts`
5. Use in components

### To Add an API Endpoint
1. Create route in `app/api/`
2. Export GET/POST/PUT function
3. Use in components via fetch
4. Done!

### To Add UI Component
1. Use existing shadcn/ui components
2. Or create custom in `components/`
3. Import and use
4. Style with Tailwind

---

## Performance Tips

- Use server components when possible
- Minimize re-renders with React.memo
- Cache API responses
- Optimize images
- Lazy load components
- Use database indexes

## Security Checklist

- [ ] .env.local not in git
- [ ] HTTPS enabled in production
- [ ] RLS policies active
- [ ] Input validation present
- [ ] Rate limiting configured
- [ ] CORS properly set
- [ ] Secrets rotated regularly
- [ ] SSL certificate valid

---

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Lint code

# Database
npm run db:init          # Initialize database

# Deployment
git push origin main     # Push to GitHub
# Then deploy via Vercel dashboard
```

---

## Directory Guide

| Path | Purpose |
|------|---------|
| `/app` | Pages and routes |
| `/lib` | Utilities and helpers |
| `/components` | UI components |
| `/types` | TypeScript types |
| `/scripts` | Database migrations |
| `/public` | Static files |

---

## Environment Variables

```env
# Must Have
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Optional
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_ADMIN_EMAIL=
```

---

## Resources

- 📖 Full README: `README.md`
- 🚀 Deployment: `DEPLOYMENT.md`
- ✨ Features: `FEATURES.md`
- 🤝 Contributing: `CONTRIBUTING.md`
- 📋 Setup Details: `SETUP.md`

---

## Getting Help

1. Check documentation files
2. Review error message
3. Check browser console
4. Check server logs
5. Open GitHub issue

---

**Ready to go? Start with `npm install` and happy coding!**
