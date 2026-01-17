# FarmEquip Deployment Guide

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations applied
- [ ] Test payment processing working
- [ ] Email verification setup complete
- [ ] SSL certificate configured
- [ ] CDN setup ready
- [ ] Monitoring configured
- [ ] Backup strategy in place

## Deploy to Vercel

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Click "Import"

### Step 3: Configure Environment Variables
In Vercel Dashboard:
1. Go to Settings → Environment Variables
2. Add all variables from `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` (use production URL)
   - `STRIPE_SECRET_KEY` (if using Stripe)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (if using Stripe)
   - `NEXT_PUBLIC_ADMIN_EMAIL`

### Step 4: Deploy
Click "Deploy" button

## Deploy to Your Own Server

### Requirements
- Node.js 18+
- npm or yarn
- PostgreSQL database
- Nginx or Apache (reverse proxy)
- SSL certificate

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd farmequip

# Install dependencies
npm install

# Build project
npm run build

# Start production server
npm start
```

### Using PM2 for Process Management

```bash
# Install PM2 globally
npm install -g pm2

# Start app with PM2
pm2 start npm --name "farmequip" -- start

# Make PM2 start on system reboot
pm2 startup
pm2 save

# View logs
pm2 logs farmequip

# Restart app
pm2 restart farmequip
```

### Nginx Configuration

```nginx
upstream farmequip {
    server localhost:3000;
}

server {
    listen 80;
    server_name your-domain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    client_max_body_size 50M;

    location / {
        proxy_pass http://farmequip;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Database Setup for Production

### Using Supabase (Recommended)

1. Create production Supabase project
2. Run migration SQL in SQL Editor:
```sql
-- Copy contents from scripts/01-init-database.sql
```
3. Update environment variables with production credentials

### Using Self-Hosted PostgreSQL

1. Create database:
```sql
CREATE DATABASE farmequip;
```

2. Create user:
```sql
CREATE USER farmequip_user WITH PASSWORD 'strong_password';
GRANT ALL PRIVILEGES ON DATABASE farmequip TO farmequip_user;
```

3. Run migrations:
```bash
psql -U farmequip_user -d farmequip -f scripts/01-init-database.sql
```

## Monitoring & Logging

### Application Monitoring

```bash
# Install monitoring tools
npm install pm2-monitoring

# Enable monitoring
pm2 install pm2-monitoring
```

### Log Management

Logs are available via PM2:
```bash
pm2 logs farmequip
```

Or use centralized logging service like:
- Sentry for error tracking
- LogRocket for session replay
- ELK Stack for log aggregation

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (AWS ELB, Nginx)
- Multiple app instances behind load balancer
- Shared database connection pool

### Vertical Scaling
- Increase server resources (CPU, RAM)
- Optimize database queries
- Implement caching layer (Redis)

### Database Optimization
- Add indexes on frequently queried columns
- Enable query result caching
- Use connection pooling
- Monitor slow queries

## Security Hardening

### HTTPS/SSL
```bash
# Use Let's Encrypt for free SSL
sudo certbot certonly --standalone -d your-domain.com
```

### CORS Setup
Update `next.config.mjs`:
```javascript
const nextConfig = {
  headers: async () => [
    {
      source: "/api/:path*",
      headers: [
        {
          key: "Access-Control-Allow-Origin",
          value: process.env.ALLOWED_ORIGINS || "*",
        },
      ],
    },
  ],
}
```

### Rate Limiting
Use middleware like express-rate-limit:
```bash
npm install express-rate-limit
```

### Environment Security
- Never commit `.env` files
- Use `.env.local` for development
- Rotate secrets regularly
- Use different keys for production

## Backup Strategy

### Database Backups
```bash
# Automated daily backup to S3
0 2 * * * pg_dump farmequip | gzip > s3://backup-bucket/db-$(date +%Y%m%d).sql.gz
```

### Application Backups
- Git repositories as backup
- Code versioning and tagging
- Release notes documentation

## Performance Tuning

### Response Times
- Monitor API response times
- Optimize database queries
- Implement caching strategies
- Use CDN for static assets

### Resource Usage
- Monitor CPU usage
- Track memory consumption
- Analyze disk I/O
- Optimize image sizes

### Load Testing
```bash
npm install -g artillery
artillery quick --count 100 --num 1000 https://your-domain.com
```

## Maintenance

### Regular Updates
```bash
# Check for updates
npm outdated

# Update packages safely
npm update

# Security audit
npm audit
npm audit fix
```

### Database Maintenance
```bash
# Analyze query plans
EXPLAIN ANALYZE SELECT * FROM equipment;

# Vacuum database
VACUUM ANALYZE;

# Reindex
REINDEX DATABASE farmequip;
```

## Disaster Recovery

### Recovery Procedures
1. Restore database from backup
2. Redeploy application
3. Verify data integrity
4. Test all functions
5. Monitor for issues

### Failover Setup
- Multiple database replicas
- Application redundancy
- Automated failover
- Regular failover drills

## Monitoring Checklist

- [ ] Server uptime monitoring
- [ ] Database health checks
- [ ] API response time tracking
- [ ] Error rate monitoring
- [ ] Resource usage tracking
- [ ] Security scanning
- [ ] Backup verification
- [ ] SSL certificate expiry alerts

## Support & Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Supabase Docs](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs)
