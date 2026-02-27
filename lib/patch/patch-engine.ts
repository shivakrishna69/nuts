import { RefinementRequest, Patch, DesignState } from '@/lib/types';
import { generateId } from '@/lib/utils';

export function parseRefinementPrompt(prompt: string, designState: DesignState) {
    const lowerPrompt = prompt.toLowerCase();

    // Identify target section
    const sectionKeywords = {
        hero: ['hero', 'header', 'top', 'headline', 'banner'],
        features: ['features', 'feature', 'benefits'],
        pricing: ['pricing', 'price', 'plans', 'cost'],
        testimonials: ['testimonials', 'testimonial', 'reviews', 'feedback'],
        cta: ['cta', 'call to action', 'button'],
        footer: ['footer', 'bottom'],
    };

    let targetSectionId: string | null = null;
    let targetSectionType: string | null = null;

    for (const [sectionType, keywords] of Object.entries(sectionKeywords)) {
        if (keywords.some(keyword => lowerPrompt.includes(keyword))) {
            const section = designState.sections.find(s => s.type === sectionType);
            if (section) {
                targetSectionId = section.id;
                targetSectionType = sectionType;
                break;
            }
        }
    }

    // If no specific section mentioned, target the first section (hero)
    if (!targetSectionId && designState.sections.length > 0) {
        targetSectionId = designState.sections[0].id;
        targetSectionType = designState.sections[0].type;
    }

    // Identify target element
    const elementKeywords = {
        headline: ['headline', 'title', 'heading', 'h1'],
        subheadline: ['subheadline', 'subtitle', 'description', 'tagline'],
        button: ['button', 'cta', 'link'],
        image: ['image', 'picture', 'photo', 'visual'],
        background: ['background', 'bg', 'backdrop'],
        layout: ['layout', 'structure', 'arrangement', 'position'],
    };

    let targetElement: string | null = null;

    for (const [element, keywords] of Object.entries(elementKeywords)) {
        if (keywords.some(keyword => lowerPrompt.includes(keyword))) {
            targetElement = element;
            break;
        }
    }

    // Identify change type
    const changeTypes = {
        content: ['change', 'update', 'replace', 'text', 'wording', 'copy'],
        style: ['color', 'gradient', 'background', 'font', 'size', 'spacing', 'shadow'],
        structure: ['add', 'remove', 'move', 'reorder', 'layout'],
    };

    let changeType: string = 'content';

    for (const [type, keywords] of Object.entries(changeTypes)) {
        if (keywords.some(keyword => lowerPrompt.includes(keyword))) {
            changeType = type;
            break;
        }
    }

    return {
        targetSectionId,
        targetSectionType,
        targetElement,
        changeType,
        prompt,
    };
}

export function applyPatch(designState: DesignState, patch: Patch): DesignState {
    const newState = JSON.parse(JSON.stringify(designState)); // Deep clone

    const section = newState.sections.find((s: any) => s.id === patch.targetSectionId) as any;
    if (!section) return newState;

    // Apply changes
    Object.keys(patch.changes).forEach(key => {
        if (key.startsWith('content.')) {
            const contentKey = key.replace('content.', '');
            section.content[contentKey] = patch.changes[key];
        } else if (key.startsWith('styles.')) {
            const styleKey = key.replace('styles.', '');
            section.styles[styleKey] = patch.changes[key];
        }
    });

    newState.metadata.updatedAt = new Date().toISOString();

    return newState;
}

export function createPatch(
    designState: DesignState,
    targetSectionId: string,
    targetElement: string | null,
    changes: Record<string, any>,
    prompt: string
): Patch {
    const section = designState.sections.find(s => s.id === targetSectionId) as any;
    if (!section) {
        throw new Error('Section not found');
    }

    // Store previous state for undo
    const previousState: Record<string, any> = {};
    Object.keys(changes).forEach(key => {
        if (key.startsWith('content.')) {
            const contentKey = key.replace('content.', '');
            previousState[key] = section.content[contentKey];
        } else if (key.startsWith('styles.')) {
            const styleKey = key.replace('styles.', '');
            previousState[key] = section.styles[styleKey];
        }
    });

    return {
        id: generateId(),
        timestamp: new Date().toISOString(),
        prompt,
        targetSectionId,
        targetElement: targetElement || undefined,
        changes,
        previousState,
    };
}

export function generateChangesFromPrompt(
    prompt: string,
    targetSectionType: string,
    targetElement: string | null
): Record<string, any> {
    const changes: Record<string, any> = {};
    const lowerPrompt = prompt.toLowerCase();

    // Content changes
    if (lowerPrompt.includes('shorter') && targetElement === 'headline') {
        // This would ideally use an LLM to shorten the text
        // For now, we'll flag it for manual handling
        changes['content.headline'] = 'Shortened headline (manual edit required)';
    }

    // Style changes
    if (lowerPrompt.includes('gradient')) {
        if (lowerPrompt.includes('background')) {
            changes['styles.backgroundColor'] = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    }

    if (lowerPrompt.includes('larger') || lowerPrompt.includes('bigger')) {
        if (targetElement === 'headline') {
            changes['styles.fontSize'] = '4rem';
        }
    }

    if (lowerPrompt.includes('smaller')) {
        if (targetElement === 'headline') {
            changes['styles.fontSize'] = '2rem';
        }
    }

    // Color changes
    const colorMatch = lowerPrompt.match(/(?:color|colour)\s+(?:to\s+)?([a-z]+)/);
    if (colorMatch) {
        const colorMap: Record<string, string> = {
            blue: '#3b82f6',
            red: '#ef4444',
            green: '#10b981',
            purple: '#8b5cf6',
            pink: '#ec4899',
            yellow: '#f59e0b',
        };
        const color = colorMap[colorMatch[1]];
        if (color) {
            changes['styles.color'] = color;
        }
    }

    return changes;
}
