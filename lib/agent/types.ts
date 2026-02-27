import { DesignSpec as LegacyDesignSpec } from '../design-spec';

export interface AgentContext {
    prompt: string;
    websiteType: string;
    style: string;
    projectId?: string;
    businessProfile?: any;
    existingSections?: string[]; // "hero", "features", "faq"
    designInspiration?: any[];
}

// 1. Strategic Prompt Architect Output
export interface StrategicDesignSpec {
    coreIdentity: {
        tone: string;
        brandVoice: string;
    };
    visualSystem: {
        colorRule: {
            primary: string; // 60%
            secondary: string; // 30%
            accent: string; // 10%
        };
        fontPairing: {
            heading: string;
            body: string;
        };
    };
    userJourney: {
        powerMoveCTA: string;
    };
    marketAnalysis: {
        niche: string;
        designMandate: string; // e.g., "Swiss Minimalist" or "Bento-Grid"
    };
    creativeDirectives: string[]; // Captures specific prompt nuances (e.g., "Experimental Typography", "Magnetic Button")
    page_blueprint: {
        section: string;
        goal: string;
        layout: string;
        copy: string;
    }[];
}

// 2. Structural Architect Output
export interface FunctionalSkeleton {
    pageId: string;
    components: {
        id: string; // data-agent-id
        type: string; // "BentoHero", "FeatureGrid", etc.
        state: 'loading' | 'active' | 'empty';
        blueprintMatch: string; // links back to page_blueprint
        animationTrigger?: string; // "onViewportEnter"
    }[];
}

// 3. Visual Design Master Output
export interface AestheticSpec {
    skeleton: FunctionalSkeleton;
    uiPatterns: {
        gridGap: string; // "gap-6"
        glassmorphism: string; // "backdrop-blur-xl"
        typographyScale: string; // "hero-72px"
    };
    imageQueries: Record<string, string>; // data-agent-id -> search query
    alignmentFeedback?: string; // Optional feedback from designer to architect
    creativeDirectives: string[]; // Flowed from Strategic Architect
    motionSpecs: {
        transitionType: string; // "spring"
        staggerChildren: number;
    };
}
export interface EngineeringOutput {
    code: string; // Full React Component
    imports: string[];
    dataAgentIds: string[]; // List of IDs implemented
}

// 5. QA Output
export interface QAOutput {
    status: 'APPROVED' | 'REJECTED';
    agentName?: string;
    issue?: string;
    requiredFix?: string;
}

// Legacy support
export interface PlannerOutput {
    structure: {
        id: string;
        type: string;
        purpose: string;
        requirements: string[];
    }[];
    palette: any;
    designRationale: string;
    image_seeds?: number[];
}

export interface CoderOutput {
    code: string;
    imports: string[];
}

export interface AgentError {
    step: 'planning' | 'coding' | 'strategic' | 'structural' | 'visual' | 'engineering' | 'qa';
    message: string;
    rawOutput?: string;
}
