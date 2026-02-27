import { DesignSpec } from './design-spec';

export function convertSpecToDesignState(spec: DesignSpec): any {
    return {
        id: spec.id,
        sections: spec.sections || [],
        palette: spec.palette,
        typography: { heading: 'Inter', body: 'Inter' },
        metadata: {
            id: spec.id,
            title: spec.title || 'Untitled',
            websiteType: spec.websiteType,
            style: spec.style,
            lastModified: new Date()
        }
    };
}
