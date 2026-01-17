# FarmEquip - Smart Farm Equipment Sharing & Rental Platform

A comprehensive digital platform that enables farmers to easily rent and share agricultural equipment in a transparent and affordable way.

## Features

### Core Features
- **User Management**: Farmer and Equipment Owner profiles with verification
- **Equipment Discovery**: Browse and filter agricultural machinery by category and location
- **Booking System**: Reserve equipment with flexible hourly, daily, and weekly rentals
- **Payment Integration**: Support for Stripe (cards) and bank transfers
- **Real-time GPS Tracking**: Track equipment location during rentals
- **Messaging System**: Direct in-app communication between farmers and owners
- **Ratings & Reviews**: Community-based trust system for transparency
- **Insurance Tracking**: Monitor equipment insurance status and coverage

### Unique Features
- **AI Equipment Recommendations**: Smart suggestions based on farm size and equipment needs
- **Automated Pricing Suggestions**: ML-based market analysis for competitive pricing
- **Admin Dashboard**: Comprehensive platform oversight and dispute management
- **Equipment Insurance System**: Track insurance validity and coverage amounts
- **Dispute Resolution**: Built-in system for handling rental conflicts

## Tech Stack

- **Frontend**: Next.js 16+ with TypeScript
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe & Bank Transfers
- **Styling**: Tailwind CSS + shadcn/ui
- **Maps**: GPS tracking integration
- **Real-time**: Supabase real-time subscriptions

## Project Structure

```
farmequip/
├── app/
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── equipment/         # Equipment browsing and listing
│   ├── booking/           # Booking management
│   ├── payment/           # Payment processing
│   ├── messages/          # In-app messaging
│   ├── profile/           # User profiles
│   ├── admin/             # Admin dashboard
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── lib/
│   ├── supabase.ts        # Supabase client setup
│   ├── constants.ts       # App constants
│   ├── utils.ts           # Utility functions
│   └── types/
│       └── index.ts       # TypeScript types
├── components/ui/         # Reusable UI components
├── scripts/
│   └── 01-init-database.sql  # Database schema
└── public/                # Static assets
```

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Stripe account (for payment processing)

### 2. Clone Repository

```bash
git clone https://github.com/yourusername/farmequip.git
cd farmequip
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Environment Setup

Create a `.env.local` file in the project root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Redirect URL (for email verification)
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback

# Stripe (optional for full payment integration)
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Admin
NEXT_PUBLIC_ADMIN_EMAIL=admin@farmequip.com
```

### 5. Database Setup

The database schema is pre-defined in `scripts/01-init-database.sql`. To set it up:

**Option A: Using Supabase Dashboard**
1. Go to your Supabase project
2. Open the SQL Editor
3. Copy the contents of `scripts/01-init-database.sql`
4. Paste and execute the SQL

**Option B: Using CLI (if available)**
```bash
npm run db:init
```

### 6. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## API Key Setup Guide

### Supabase API Keys

1. Go to [Supabase Dashboard](https://supabase.com)
2. Create a new project or select existing
3. Go to Settings → API
4. Copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### Stripe Setup (Optional)

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Click "Developers" in the sidebar
3. Go to "API Keys"
4. Copy:
   - Publishable Key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - Secret Key → `STRIPE_SECRET_KEY`

## Database Schema

### Users Table
- Stores farmer and equipment owner profiles
- Fields: email, full_name, phone, role, rating, verification status

### Equipment Table
- Agricultural machinery listings
- Fields: name, category, pricing, GPS coordinates, insurance info

### Bookings Table
- Rental reservations with status tracking
- Fields: renter_id, owner_id, equipment_id, dates, amount, status

### Payments Table
- Payment transaction records
- Fields: booking_id, amount, method, status, transaction IDs

### Messages Table
- In-app messaging between users
- Fields: sender_id, receiver_id, message content, read status

### GPS Tracking Table
- Real-time equipment location data
- Fields: equipment_id, coordinates, timestamp, accuracy

### Ratings Table
- Equipment and user reviews
- Fields: booking_id, rater_id, rating, review text

### Insurance Table
- Equipment insurance details
- Fields: equipment_id, policy info, coverage, validity dates

### Disputes Table
- Rental conflict management
- Fields: booking_id, raised by, status, resolution

## User Roles

### Farmer
- Browse and rent equipment
- Make bookings and payments
- Rate equipment and owners
- Track rental equipment

### Equipment Owner
- List agricultural machinery
- Manage bookings
- Set rental pricing
- Receive payments

### Admin
- Manage user accounts
- Resolve disputes
- View platform analytics
- Monitor payments

## Key Features Guide

### 1. Equipment Discovery
- Browse equipment by category
- Filter by location
- View detailed specifications
- Check owner ratings

### 2. Booking Process
1. Select equipment
2. Choose rental type (hourly/daily/weekly)
3. Set dates and quantity
4. Review pricing and deposit
5. Proceed to payment

### 3. Payment System
- **Stripe**: Immediate card payment processing
- **Bank Transfer**: Manual transfer with reference tracking
- Automatic deposit deduction
- Platform fee (8%) automatically calculated

### 4. GPS Tracking
- Real-time equipment location
- Track during active rentals
- Location history
- Speed and heading data

### 5. Messaging
- Direct user-to-user communication
- Booking-specific conversations
- Read/unread status
- Message history

### 6. Ratings & Reviews
- 5-star rating system
- Detailed review feedback
- Aspect-based ratings (punctuality, condition, communication)
- Public profile ratings

### 7. Admin Dashboard
- User management
- Dispute resolution
- Payment analytics
- Platform statistics

## Unique Features Explained

### AI Equipment Recommendations
The system uses farm size, farm type, and rental history to recommend relevant equipment, helping farmers discover machinery they might need.

### Automated Pricing Suggestions
Market analysis engine suggests competitive pricing based on:
- Equipment category and condition
- Location-based rates
- Supply and demand trends
- Historical booking data

### Insurance Tracking
Track insurance status for equipment with:
- Policy details and coverage amounts
- Validity date monitoring
- Coverage verification before bookings
- Insurance claim management

## Troubleshooting

### Authentication Issues
- Check Supabase credentials in `.env.local`
- Ensure email verification is enabled
- Check browser cookies/localStorage

### Database Connection Errors
- Verify Supabase project is active
- Check service role key has proper permissions
- Verify network connectivity

### Payment Issues
- For Stripe: Use test card `4242 4242 4242 4242`
- Ensure Stripe keys are correctly set
- Check payment method selection

### GPS Tracking Not Working
- Ensure device has location permission
- Check GPS coordinates format (latitude, longitude)
- Verify GPS is enabled during booking

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Create new project and select your repository
4. Add environment variables from `.env.local`
5. Deploy!

```bash
npm run build
npm start
```

## Security Considerations

- Row-Level Security (RLS) enabled on all database tables
- Password hashing with bcrypt
- Secure session management
- Input validation on all forms
- SQL injection prevention with parameterized queries
- CORS protection
- Rate limiting on API endpoints

## Performance Optimization

- Server-side rendering for faster initial load
- Database indexing on frequently queried fields
- Image optimization with Next.js Image component
- Caching strategy for equipment listings
- Lazy loading for messages and reviews

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues and questions:
- Open an issue on GitHub
- Email: support@farmequip.com
- Documentation: `/docs`

## License

MIT License - See LICENSE file for details

## Roadmap

- Mobile app (React Native)
- Advanced analytics dashboard
- Predictive maintenance alerts
- Equipment condition monitoring
- Integration with government schemes
- Multi-language support
- WhatsApp integration

## Acknowledgments

- Built with Next.js and Supabase
- UI Components from shadcn/ui
- Styling with Tailwind CSS
- Icons from lucide-react

---

**FarmEquip** - Empowering farmers through equipment sharing and collaborative farming.
