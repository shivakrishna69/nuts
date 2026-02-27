import { z } from 'zod';
import { Palette, SectionTypeSchema } from './design-spec';

// Export everything from design-spec
export * from './design-spec';

// Compatibility Types
export type ColorPalette = Palette;
export type SectionType = z.infer<typeof SectionTypeSchema>;

export interface ProjectMetadata {
    id: string;
    title: string;
    description?: string;
    lastModified: Date;
    authorId?: string;
    websiteType: string;
    style: string;
}

// Editor State Interface (superset of DesignSpec + Editor specifics)
export interface DesignState {
    id: string;
    sections: any[]; // Using any[] for flexibility during migration, or strictly DesignSection[]
    palette: ColorPalette;
    typography: any;
    metadata: ProjectMetadata;
    activeSectionId?: string | null;
    label?: string;
    designRationale?: string;
    timestamp?: Date;
}

// Legacy Section interface if needed by Editor grid
export interface Section {
    id: string;
    type: SectionType;
    content: Record<string, any>;
    styles?: Record<string, any>;
    background?: Record<string, any>;
    locked?: boolean;
    order?: number;
}

export interface RefinementRequest {
    prompt: string;
    projectId?: string;
    variantId?: string;
    targetSectionId?: string;
}

export interface Patch {
    id: string;
    timestamp: string;
    prompt: string;
    targetSectionId: string;
    targetElement?: string;
    changes: Record<string, any>;
    previousState: Record<string, any>;
}

export type StyleType = string;
export type WebsiteType = string;

export interface GenerationRequest {
    prompt: string;
    websiteType?: WebsiteType;
    style?: StyleType;
    sections: string[]; // Added this line
    businessProfile?: {
        name: string;
        type: string;
        description: string;
        goal: string;
    };
}
