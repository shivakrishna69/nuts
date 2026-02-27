# NUTS - Quick Start Guide

## ✅ Application is Now Running!

The NUTS application is successfully running at **http://localhost:3000**

### What Was Fixed

The initial error you saw was due to:
1. **Database not configured** - The app tried to connect to PostgreSQL but no database was set up
2. **Tailwind CSS v4 syntax** - The project uses Tailwind CSS v4 which has different syntax than v3

### Current Status

✅ **Dev server running** on port 3000
✅ **Landing page working** - Visit http://localhost:3000
✅ **Builder UI working** - Visit http://localhost:3000/app
✅ **Demo mode enabled** - App works WITHOUT database setup!

### How It Works Now

The application now has **two modes**:

#### 1. Demo Mode (Current - No Database Required)
- ✅ Landing page fully functional
- ✅ Builder interface loads
- ✅ Generation uses mock section blueprints
- ✅ Creates 3 premium variants
- ❌ Cannot save projects (no database)
- ❌ Cannot use refinements (requires saved projects)

#### 2. Full Mode (Requires Database Setup)
- ✅ Everything in Demo Mode
- ✅ Save projects to database
- ✅ Load existing projects
- ✅ Apply refinements to saved projects
- ✅ Track change history

### Try It Now!

1. **Open your browser** and go to: http://localhost:3000
2. **Click "Launch Builder"** or go to http://localhost:3000/app
3. **Enter a prompt** like:
   - "Create a modern SaaS landing page for an AI startup"
   - "Build a premium restaurant website with dark theme"
   - "Design a minimal portfolio site"
4. **Select options**:
   - Website Type (SaaS, Agency, E-commerce, etc.)
   - Style (Modern, Minimal, Premium, etc.)
   - Customize colors
5. **Click "Generate"** to see 3 premium variants!

### Want Full Functionality?

To enable project saving and refinements, set up a database:

**Quick Setup (5 minutes) - Using Neon (Free)**:

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string
4. Update your `.env` file:
   ```env
   DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
   ```
5. Run:
   ```bash
   npm run db:push
   npm run db:seed
   ```
6. Restart the dev server (Ctrl+C, then `npm run dev`)

See [SETUP.md](file:///d:/captiana/nuts/SETUP.md) for detailed instructions.

### What You Can Do Right Now

**Without Database**:
- ✅ View the premium landing page
- ✅ Access the builder interface
- ✅ Generate websites from prompts
- ✅ Toggle between 3 variants
- ✅ See live previews
- ✅ Explore the UI and design system

**With Database** (after setup):
- ✅ All of the above, plus:
- ✅ Save your generated projects
- ✅ Load and edit existing projects
- ✅ Apply surgical refinements
- ✅ Track change history
- ✅ Use the full visual editor

### Project Structure

```
http://localhost:3000/          → Landing page
http://localhost:3000/app       → Main builder (works in demo mode!)
http://localhost:3000/nuts/[id] → Visual editor (requires database)
```

### Need Help?

- **Full Documentation**: [README.md](file:///d:/captiana/nuts/README.md)
- **Setup Guide**: [SETUP.md](file:///d:/captiana/nuts/SETUP.md)
- **Feature Walkthrough**: [walkthrough.md](file:///C:/Users/hello/.gemini/antigravity/brain/bf5073e5-8699-4033-8acb-427f2bf2c240/walkthrough.md)

---

## 🎉 You're All Set!

Open http://localhost:3000 in your browser and start building amazing websites with AI!
