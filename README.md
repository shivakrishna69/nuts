# NUTS - Prompt-to-Website + Smart Editor

A premium, Lovable-style web application builder that enables users to generate high-quality websites through natural language prompts and refine them with a smart visual editor.

## Features

- **AI-Powered Generation**: Transform prompts into premium websites instantly
- **3 Variants Per Generation**: Get multiple design options to choose from
- **Surgical Refinements**: Make targeted changes without regenerating everything
- **Smart Editor**: Visual editing with intelligent suggestions
- **Premium Design System**: Glass effects, gradients, and modern aesthetics
- **Section Blueprints**: 15+ pre-built premium section templates

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Database**: Prisma + PostgreSQL
- **Canvas Editor**: Konva.js (lazy-loaded)
- **Authentication**: NextAuth.js (ready to configure)
- **Storage**: AWS S3 compatible (optional)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or cloud)

### Installation

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

Edit `.env` and update the `DATABASE_URL`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/nuts_db?schema=public"
```

3. **Initialize the database**:
```bash
# Push the schema to your database
npm run db:push

# Seed the database with section blueprints
npm run db:seed
```

4. **Start the development server**:
```bash
npm run dev
```

5. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
nuts/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── generate/      # Website generation endpoint
│   │   ├── refine/        # Refinement endpoint
│   │   └── projects/      # Project CRUD
│   ├── app/               # Main builder page
│   ├── nuts/[id]/         # Editor page
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── builder/          # Builder-specific components
├── lib/                   # Utilities and core logic
│   ├── generation/       # Generation engine
│   ├── patch/            # Patch engine for refinements
│   ├── types.ts          # TypeScript types
│   └── utils.ts          # Helper functions
├── prisma/               # Database schema and seeds
│   ├── schema.prisma     # Prisma schema
│   └── seed.ts           # Seed script
└── public/               # Static assets
```

## Usage

### 1. Generate a Website

1. Go to `/app` (or click "Launch Builder" from homepage)
2. Enter a prompt describing your website
3. Select website type, style, and customize colors
4. Click "Generate" to create 3 premium variants
5. Toggle between variants to choose your favorite

### 2. Refine Your Design

1. After generation, enter refinement prompts like:
   - "Make the hero headline shorter"
   - "Add a gradient background to the hero"
   - "Change the pricing section color to blue"
2. Click "Apply Change" to update only the targeted section
3. All changes are tracked in history

### 3. Edit in Visual Editor

1. Click "Open in Editor" to launch the full editor
2. Use the layers panel to navigate sections
3. Click elements to edit properties
4. View smart suggestions for each section type

## Database Schema

- **User**: Authentication and user management
- **Project**: Stores design state, palette, typography, and history
- **SectionBlueprint**: Template library for sections
- **Asset**: Uploaded images and media files

## API Endpoints

- `POST /api/generate` - Generate website from prompt
- `POST /api/refine` - Apply refinement to existing project
- `GET /api/projects/[id]` - Fetch project
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

## Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push Prisma schema to database
npm run db:seed      # Seed database with blueprints
npm run db:studio    # Open Prisma Studio
```

## Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Secret for NextAuth.js
- `NEXTAUTH_URL` - Base URL for NextAuth.js

Optional:
- `AWS_*` - AWS S3 credentials for asset storage
- `OPENAI_API_KEY` - For enhanced prompt parsing
- `UPSTASH_*` - For rate limiting

## Current Status

✅ **Completed**:
- Project setup and configuration
- Database schema and seed data
- Premium design system
- UI component library
- Main builder interface
- Generation engine with blueprint matching
- Patch engine for surgical refinements
- API routes for generation and refinement
- Basic editor page structure

🚧 **In Progress**:
- Enhanced preview rendering
- Full visual editor with Konva.js
- Smart suggestions panel

📋 **Planned**:
- Authentication system
- Export functionality (PNG/SVG/PDF)
- Share links
- Advanced editor features
- Performance optimizations

## Contributing

This is a demonstration project. Feel free to fork and customize for your needs.

## License

MIT
