# OpenAI Integration Guide

## Overview

NUTS now includes **OpenAI-powered design generation** for creating truly modern, contextual websites that match client requirements perfectly.

## Features

### 1. **Intelligent Prompt Analysis**
The AI analyzes your prompt to extract:
- Industry/business type
- Design tone (professional, casual, luxury, playful, minimal)
- Target audience
- Key features to highlight
- Recommended sections
- Unique selling points
- Suggested color schemes

### 2. **AI-Generated Content**
For each section, the AI generates:
- **Hero**: Compelling headlines, subheadlines, and CTAs
- **Features**: Feature titles and descriptions with appropriate icons
- **Pricing**: Plan names, pricing, and feature lists
- **Testimonials**: Realistic testimonials with author details
- **CTA**: Persuasive call-to-action copy
- **Footer**: Brand messaging and navigation structure

### 3. **Design Variations**
Creates 3 distinct design variations with:
- Different color palettes tailored to the brand
- Unique design styles
- Varied layouts and compositions

## Setup

### 1. Get an OpenAI API Key

⚠️ **IMPORTANT**: Never share your API key publicly!

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new secret key
3. Copy the key (starts with `sk-proj-...`)

### 2. Add to Environment Variables

Edit your `.env` file:

```env
OPENAI_API_KEY="sk-proj-YOUR_KEY_HERE"
```

### 3. Restart the Dev Server

```bash
# Stop the current server (Ctrl+C)
npm run dev
```

## Usage

### Without OpenAI (Basic Mode)
- Uses simple keyword matching
- Generic content placeholders
- Predefined color palettes
- Still creates beautiful websites!

### With OpenAI (Enhanced Mode)
- Deep prompt understanding
- Contextual, industry-specific content
- Custom color schemes per brand
- Tailored design recommendations

## Example Prompts

Try these prompts to see the AI in action:

### SaaS Startup
```
Create a modern SaaS landing page for an AI-powered project management tool.
Target audience: tech-savvy product managers and development teams.
Key features: AI task prioritization, real-time collaboration, smart analytics.
Tone: professional yet approachable, innovative.
```

### Luxury Restaurant
```
Build a premium restaurant website for a fine dining establishment.
Michelin-star quality, French cuisine, elegant atmosphere.
Target audience: affluent food enthusiasts aged 35-60.
Tone: sophisticated, exclusive, refined.
```

### Creative Agency
```
Design a bold, creative agency website for a boutique design studio.
Specializing in branding and digital experiences.
Target audience: startups and scale-ups looking for premium design.
Tone: playful, innovative, cutting-edge.
```

### E-commerce Fashion
```
Create a minimalist e-commerce site for sustainable fashion brand.
Eco-friendly materials, modern designs, ethical production.
Target audience: environmentally conscious millennials and Gen Z.
Tone: clean, authentic, purpose-driven.
```

## How It Works

### 1. Prompt Analysis
```typescript
const aiAnalysis = await analyzePromptWithAI(prompt);
// Returns:
{
  industry: "saas",
  tone: "professional",
  targetAudience: "product managers and developers",
  keyFeatures: ["AI task prioritization", "real-time collaboration", ...],
  colorScheme: { primary: "#0ea5e9", secondary: "#6366f1", accent: "#d946ef" },
  designStyle: "modern",
  sections: ["hero", "features", "pricing", "testimonials", "cta", "footer"],
  uniqueSellingPoints: [...],
  contentSuggestions: { headline: "...", subheadline: "...", cta: "..." }
}
```

### 2. Content Generation
```typescript
const content = await generateSectionContent(
  "hero",
  "saas",
  "professional",
  "AI project management tool for teams"
);
// Returns:
{
  headline: "Supercharge Your Team's Productivity with AI",
  subheadline: "The intelligent project management platform that helps...",
  ctaPrimary: "Start Free Trial",
  ctaSecondary: "Watch Demo"
}
```

### 3. Design Variations
```typescript
const variations = await generateDesignVariations(prompt, 3);
// Returns 3 unique design variations with different:
// - Color palettes
// - Design styles
// - Visual approaches
```

## API Usage & Costs

### Model Used
- **gpt-4o-mini**: Fast, cost-effective, high-quality

### Estimated Costs (as of Jan 2024)
- **Prompt analysis**: ~$0.001 per generation
- **Content generation**: ~$0.002 per section
- **Design variations**: ~$0.001 per set

**Total per website**: ~$0.01 - $0.02

### Rate Limits
- Free tier: 3 requests/minute
- Paid tier: 60+ requests/minute

## Console Output

When OpenAI is enabled, you'll see:

```
🤖 AI Analysis: Enabled
   Industry: saas
   Style: modern
   Tone: professional
   Sections: hero, features, pricing, footer
🎨 Generated 3 AI-powered variations
   ✨ AI-generated content for hero section
   ✨ AI-generated content for features section
   ✨ AI-generated content for pricing section
   ✨ AI-generated content for footer section
```

## Fallback Behavior

If OpenAI is not configured or fails:
- ✅ App continues to work normally
- ✅ Uses basic prompt parsing
- ✅ Uses template content
- ✅ Uses predefined palettes
- ℹ️ Console shows: "OpenAI not configured, using basic analysis"

## Security Best Practices

1. **Never commit `.env` to git**
   - Already in `.gitignore`
   - Use `.env.example` as template

2. **Rotate keys regularly**
   - Revoke old keys
   - Generate new ones monthly

3. **Monitor usage**
   - Check [platform.openai.com/usage](https://platform.openai.com/usage)
   - Set spending limits

4. **Use environment-specific keys**
   - Development key for local work
   - Production key for deployed app

## Troubleshooting

### "OpenAI not configured"
- Check `.env` file has `OPENAI_API_KEY`
- Restart dev server after adding key
- Verify key starts with `sk-proj-`

### "Rate limit exceeded"
- Wait 60 seconds
- Upgrade to paid tier
- Reduce generation frequency

### "Invalid API key"
- Key may be revoked
- Generate new key
- Update `.env`

### AI content not appearing
- Check console for "✨ AI-generated content" messages
- Verify OpenAI API key is valid
- Check network connection

## Benefits

### For Users
- ✅ More relevant, contextual designs
- ✅ Professional copy that matches their brand
- ✅ Faster iteration with better starting points
- ✅ Industry-specific recommendations

### For Development
- ✅ Reduces manual content creation
- ✅ Scales to any industry/niche
- ✅ Learns from user feedback
- ✅ Continuously improves

---

## Next Steps

1. **Add your OpenAI API key** to `.env`
2. **Restart the dev server**
3. **Try the example prompts** above
4. **Compare results** with and without AI
5. **Experiment** with different prompt styles

Enjoy creating truly modern, client-specific websites! 🚀
