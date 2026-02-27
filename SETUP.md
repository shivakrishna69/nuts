# NUTS Setup Guide

## Quick Start (No Database Required for Testing)

If you want to test the UI without setting up a database:

1. **Install dependencies**:
```bash
npm install
```

2. **Start the dev server**:
```bash
npm run dev
```

3. **View the landing page**:
Open [http://localhost:3000](http://localhost:3000)

**Note**: The builder functionality (`/app`) will require database setup to work.

---

## Full Setup with Database

### Option 1: Local PostgreSQL

1. **Install PostgreSQL** (if not already installed):
   - Windows: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
   - Mac: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Create a database**:
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE nuts_db;

# Exit
\q
```

3. **Update `.env` file**:
```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/nuts_db?schema=public"
```

4. **Initialize database**:
```bash
npm run db:push
npm run db:seed
```

### Option 2: Cloud Database (Recommended for Quick Start)

**Using Neon (Free PostgreSQL)**:

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string
4. Update `.env`:
```env
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
```

5. **Initialize database**:
```bash
npm run db:push
npm run db:seed
```

**Using Supabase (Free PostgreSQL)**:

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings → Database → Connection String
4. Copy the connection string and replace `[YOUR-PASSWORD]` with your password
5. Update `.env`
6. Run `npm run db:push` and `npm run db:seed`

---

## Verifying Setup

After database setup, verify everything works:

1. **Check Prisma connection**:
```bash
npx prisma studio
```
This should open Prisma Studio in your browser showing your database tables.

2. **Check seed data**:
In Prisma Studio, you should see:
- `SectionBlueprint` table with 15+ entries
- Tables for `User`, `Project`, `Asset`

3. **Test the application**:
```bash
npm run dev
```

Navigate to [http://localhost:3000/app](http://localhost:3000/app) and try generating a website!

---

## Troubleshooting

### "Environment variable not found: DATABASE_URL"

Make sure you have a `.env` file in the root directory with:
```env
DATABASE_URL="your_connection_string_here"
```

### "Can't reach database server"

- Check if PostgreSQL is running: `pg_isready` (local) or verify cloud database status
- Verify your connection string is correct
- For local databases, ensure PostgreSQL service is started

### "Prisma generate failed"

Run these commands in order:
```bash
npm install
npx prisma generate
npm run db:push
```

### "Seed script fails"

Make sure you've run `npm run db:push` first to create the tables.

---

## Next Steps

Once setup is complete:

1. Visit [http://localhost:3000](http://localhost:3000) to see the landing page
2. Click "Launch Builder" or go to `/app` to start building
3. Try prompts like:
   - "Create a modern SaaS landing page for an AI startup"
   - "Build a premium restaurant website with dark theme"
   - "Design a minimal portfolio site"

4. After generation, try refinements:
   - "Make the hero headline shorter"
   - "Add a gradient background"
   - "Change colors to blue and purple"

Enjoy building with NUTS! 🎨
