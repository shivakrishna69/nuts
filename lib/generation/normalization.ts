import { DesignSpec, DesignSection } from '../design-spec';
import { resolveImageQuery } from '../media/freeImages';

/**
 * Normalization Layer - Ensures consistent, complete DesignSpec output
 * Runs after AI generation to fill gaps and resolve images
 */

interface NormalizationResult {
    spec: DesignSpec;
    warnings: string[];
}

export function normalizeDesignSpec(rawSpec: DesignSpec): NormalizationResult {
    const warnings: string[] = [];
    const spec = JSON.parse(JSON.stringify(rawSpec)); // Deep clone

    // 1. Ensure global tokens exist
    if (!spec.tokens) {
        spec.tokens = {
            palette: spec.palette || {},
            typography: {
                headingFont: "Inter",
                bodyFont: "Inter",
                baseSize: 16,
                scale: 1.25,
                letterSpacing: "normal"
            },
            spacing: {
                sectionY: 80,
                containerX: 32,
                gridGap: 32
            },
            radius: {
                sm: "0.375rem",
                md: "0.75rem",
                lg: "1.5rem"
            },
            shadow: {
                sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
                md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                lg: "0 20px 25px -5px rgb(0 0 0 / 0.1)"
            }
        };
        warnings.push("Added missing global tokens");
    }

    // 2. Normalize each section
    console.log(`\n🔧 NORMALIZATION: Processing ${spec.sections.length} sections`);
    spec.sections.forEach((s: any, i: number) => {
        console.log(`   ${i + 1}. ${s.type}`);
    });

    spec.sections = spec.sections.map((section: any, idx: number) =>
        normalizeSection(section, idx, warnings)
    );

    // 3. Remove empty sections
    const beforeCount = spec.sections.length;
    console.log(`\n🔍 Filtering empty sections (before: ${beforeCount})...`);

    spec.sections = spec.sections.filter((section: any) => !isSectionEmpty(section));

    if (spec.sections.length < beforeCount) {
        warnings.push(`Removed ${beforeCount - spec.sections.length} empty sections`);
        console.log(`❌ Removed ${beforeCount - spec.sections.length} empty sections`);
    }

    console.log(`✅ Final section count: ${spec.sections.length}`);
    spec.sections.forEach((s: any, i: number) => {
        console.log(`   ${i + 1}. ${s.type}`);
    });

    return { spec, warnings };
}

function normalizeSection(section: DesignSection, index: number, warnings: string[]): DesignSection {
    const content = section.content as any;

    if (content.isRawCode) {
        return section;
    }

    switch (section.type) {
        case "hero":
            return normalizeHero(section, index, warnings);
        case "features":
            return normalizeFeatures(section, index, warnings);
        case "portfolio":
            return normalizePortfolio(section, index, warnings);
        case "about":
            return normalizeAbout(section, index, warnings);
        case "contact":
            return normalizeContact(section, warnings);
        default:
            return section;
    }
}

function normalizeHero(section: DesignSection, index: number, warnings: string[]): DesignSection {
    const content = section.content as any;

    // Ensure CTAs exist
    if (!content.primaryCta) {
        content.primaryCta = { label: "Get Started", href: "#" };
        warnings.push("Hero: Added missing primary CTA");
    }
    if (!content.secondaryCta) {
        content.secondaryCta = { label: "Learn More", href: "#" };
        warnings.push("Hero: Added missing secondary CTA");
    }

    // Resolve hero image if needed
    if (content.imageQuery && !content.imageUrl) {
        content.imageUrl = resolveImageQuery(content.imageQuery, index);
    }

    // Only add stats if completely missing AND no other content exists
    // Let AI decide if stats are needed
    if (!content.stats && !content.headline && !content.subheadline) {
        content.stats = [
            { value: "10K+", label: "Users" },
            { value: "99%", label: "Satisfaction" },
            { value: "24/7", label: "Support" }
        ];
        warnings.push("Hero: Added fallback stats (no content detected)");
    }

    return section;
}

function normalizeFeatures(section: DesignSection, index: number, warnings: string[]): DesignSection {
    const content = section.content as any;

    // ONLY resolve images for AI-generated features, don't add defaults
    if (Array.isArray(content.items)) {
        content.items = content.items.map((item: any, idx: number) => {
            if (item.imageQuery && !item.imageUrl) {
                item.imageUrl = resolveImageQuery(item.imageQuery, idx);
            }
            return item;
        });
    } else {
        content.items = [];
    }

    return section;
}

function normalizePortfolio(section: DesignSection, index: number, warnings: string[]): DesignSection {
    const content = section.content as any;

    // ONLY resolve images for AI-generated portfolio items, don't add defaults
    if (Array.isArray(content.items)) {
        content.items = content.items.map((item: any, idx: number) => {
            if (item.imageQuery && !item.imageUrl) {
                item.imageUrl = resolveImageQuery(item.imageQuery, idx);
            }
            return item;
        });
    } else {
        content.items = [];
    }

    return section;
}

function normalizeAbout(section: DesignSection, index: number, warnings: string[]): DesignSection {
    const content = section.content as any;

    // ONLY resolve image for AI-generated content, don't add defaults
    // Let the AI decide what highlights/stats/skills to include

    if (content.imageQuery && !content.imageUrl) {
        content.imageUrl = resolveImageQuery(content.imageQuery, index);
    }

    return section;
}

function normalizeContact(section: DesignSection, warnings: string[]): DesignSection {
    const content = section.content as any;

    // Ensure fields exist
    if (!Array.isArray(content.fields) || content.fields.length === 0) {
        content.fields = [
            { name: "name", type: "text", label: "Name", required: true },
            { name: "email", type: "email", label: "Email", required: true },
            { name: "message", type: "textarea", label: "Message", required: true }
        ];
        warnings.push("Contact: Added default form fields");
    }

    return section;
}

function isSectionEmpty(section: DesignSection): boolean {
    const content = section.content as any;

    // If no content object at all, it's empty
    if (!content || typeof content !== 'object') {
        return true;
    }

    // Check if section has ANY meaningful content (not specific fields)
    const hasAnyContent =
        (content.headline && content.headline.trim().length > 0) ||
        (content.subheadline && content.subheadline.trim().length > 0) ||
        (content.description && content.description.trim().length > 0) ||
        (content.body && content.body.trim().length > 0) ||
        (content.badge && content.badge.trim().length > 0) ||
        (Array.isArray(content.items) && content.items.length > 0) ||
        (Array.isArray(content.fields) && content.fields.length > 0) ||
        (Array.isArray(content.highlights) && content.highlights.length > 0) ||
        (Array.isArray(content.stats) && content.stats.length > 0) ||
        (Array.isArray(content.skills) && content.skills.length > 0) ||
        (content.primaryCta && content.primaryCta.label) ||
        (content.secondaryCta && content.secondaryCta.label) ||
        (content.secondaryCta && content.secondaryCta.label) ||
        content.imageUrl ||
        content.imageQuery ||
        content.isRawCode ||
        content.code;

    console.log(`📊 Section Empty Check: ${section.type} - ${hasAnyContent ? 'HAS CONTENT' : 'EMPTY'}`);

    // Section is empty ONLY if it has NO content at all
    return !hasAnyContent;
}
