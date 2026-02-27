import { z } from "zod";

/**
 * DesignSpec V3 — Premium, production-ready schema
 * Includes global design tokens, image handling, and strict validation
 */

// ---------- Design Tokens ----------
export const TypographyTokensSchema = z.object({
    headingFont: z.string().default("Inter"),
    bodyFont: z.string().default("Inter"),
    baseSize: z.number().default(16),
    scale: z.number().default(1.25), // Type scale multiplier
    letterSpacing: z.enum(["tight", "normal", "wide"]).default("normal"),
});

export const SpacingTokensSchema = z.object({
    sectionY: z.number().default(80), // py-20 (80px)
    containerX: z.number().default(32), // px-8 (32px)
    gridGap: z.number().default(32), // gap-8
});

export const RadiusTokensSchema = z.object({
    sm: z.string().default("0.375rem"), // 6px
    md: z.string().default("0.75rem"),  // 12px
    lg: z.string().default("1.5rem"),   // 24px
});

export const ShadowTokensSchema = z.object({
    sm: z.string().default("0 1px 2px 0 rgb(0 0 0 / 0.05)"),
    md: z.string().default("0 4px 6px -1px rgb(0 0 0 / 0.1)"),
    lg: z.string().default("0 20px 25px -5px rgb(0 0 0 / 0.1)"),
});

export const DesignTokensSchema = z.object({
    palette: z.object({
        primary: z.string().default("#6366F1"),
        secondary: z.string().default("#8B5CF6"),
        accent: z.string().default("#22C55E"),
        background: z.string().default("#0B1220"),
        surface: z.string().default("#111827"),
        text: z.string().default("#E5E7EB"),
        mutedText: z.string().default("#9CA3AF"),
    }),
    typography: TypographyTokensSchema.optional(),
    spacing: SpacingTokensSchema.optional(),
    radius: RadiusTokensSchema.optional(),
    shadow: ShadowTokensSchema.optional(),
});

// ---------- Shared ----------
export const PaletteSchema = z.object({
    primary: z.string().default("#6366F1"),
    secondary: z.string().default("#8B5CF6"),
    accent: z.string().default("#22C55E"),
    background: z.string().default("#0B1220"),
    surface: z.string().default("#111827"),
    text: z.string().default("#E5E7EB"),
    mutedText: z.string().default("#9CA3AF"),
});

export const BackgroundSchema = z.object({
    kind: z.enum(["solid", "gradient", "mesh", "svgPattern"]).default("gradient"),
    config: z.any().default({}),
});

export const SectionTypeSchema = z.enum([
    "hero",
    "about",
    "features",
    "portfolio",
    "services",
    "testimonials",
    "pricing",
    "faq",
    "contact",
    "cta",
    "footer",
]);

// ---------- Section content ----------
export const HeroContentSchema = z.object({
    headline: z.string().min(1),
    subheadline: z.string().min(1),
    badge: z.string().optional(),
    primaryCta: z
        .object({
            label: z.string().min(1),
            href: z.string().default("#"),
        })
        .default({ label: "Get Started", href: "#" }),
    secondaryCta: z
        .object({
            label: z.string().min(1),
            href: z.string().default("#"),
        })
        .default({ label: "View Work", href: "#" }),
    imageQuery: z.string().optional(), // e.g., "abstract gradient dark"
    imageUrl: z.string().optional(),   // Resolved URL
    stats: z.array(z.object({
        value: z.string(),
        label: z.string(),
    })).optional(),
});

export const AboutContentSchema = z.object({
    heading: z.string().default("About"),
    body: z.string().default("Write a short bio here."),
    highlights: z.array(z.string()).default([]),
    stats: z
        .array(
            z.object({
                label: z.string(),
                value: z.string(),
            })
        )
        .default([]),
    skills: z.array(z.string()).default([]),
    imageQuery: z.string().optional(),
    imageUrl: z.string().optional(),
});

export const FeaturesContentSchema = z.object({
    heading: z.string().default("Features"),
    subheading: z.string().optional(),
    items: z
        .array(
            z.object({
                title: z.string(),
                description: z.string(),
                icon: z.string().optional(),
                imageQuery: z.string().optional(),
                imageUrl: z.string().optional(),
            })
        )
        .default([]),
});

export const PortfolioContentSchema = z.object({
    heading: z.string().default("Portfolio"),
    subheading: z.string().optional(),
    items: z
        .array(
            z.object({
                title: z.string(),
                description: z.string().optional(),
                tags: z.array(z.string()).default([]),
                imageQuery: z.string().optional(), // e.g., "dashboard ui dark"
                imageUrl: z.string().optional(),   // Resolved URL
            })
        )
        .default([]),
});

export const ContactContentSchema = z.object({
    heading: z.string().default("Contact"),
    subheading: z.string().optional(),
    fields: z
        .array(
            z.object({
                name: z.string(),
                type: z.enum(["text", "email", "textarea"]).default("text"),
                label: z.string(),
                required: z.boolean().default(true),
            })
        )
        .default([
            { name: "name", type: "text", label: "Name", required: true },
            { name: "email", type: "email", label: "Email", required: true },
            { name: "message", type: "textarea", label: "Message", required: true },
        ]),
});

export const GenericContentSchema = z.object({
    heading: z.string().default("Section"),
    subheading: z.string().optional(),
    body: z.string().optional(),
    // AGENTIC MODE SUPPORT
    isRawCode: z.boolean().optional(),
    code: z.string().optional(),
    error: z.string().optional(),
});

// ---------- Section schema ----------
export const SectionSchema = z.object({
    id: z.string().min(1),
    type: SectionTypeSchema,
    layoutPattern: z.string().default("default"),
    background: BackgroundSchema.default({ kind: "gradient", config: {} }),
    palette: PaletteSchema.optional(),
    content: z.union([
        HeroContentSchema,
        AboutContentSchema,
        FeaturesContentSchema,
        PortfolioContentSchema,
        ContactContentSchema,
        GenericContentSchema,
    ]),
});

// ---------- DesignSpec ----------
export const DesignSpecSchema = z.object({
    id: z.string().min(1),
    title: z.string().default("Untitled"),
    websiteType: z.string().default("generic"),
    style: z.string().default("modern"),
    tokens: DesignTokensSchema.optional(),
    palette: PaletteSchema.default({
        primary: "#6366F1",
        secondary: "#8B5CF6",
        accent: "#22C55E",
        background: "#0B1220",
        surface: "#111827",
        text: "#E5E7EB",
        mutedText: "#9CA3AF",
    }),
    sections: z.array(SectionSchema).default([]),
    designRationale: z.string().optional(),
});

export type DesignSpec = z.infer<typeof DesignSpecSchema>;
export type DesignSection = z.infer<typeof SectionSchema>;
export type Palette = z.infer<typeof PaletteSchema>;
export type DesignTokens = z.infer<typeof DesignTokensSchema>;

export function validateDesignSpec(input: unknown): DesignSpec {
    return DesignSpecSchema.parse(input);
}
