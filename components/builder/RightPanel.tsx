'use client';

import { useState, useEffect, useCallback } from 'react';
import { DesignState } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { SectionRenderer } from './SectionRenderer';
import { SandpackRenderer } from './SandpackRenderer';
import { resolveImageQuery } from '@/lib/media/freeImages'; // Single import
import * as LucideIcons from 'lucide-react'; // Import for runtime validation
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

interface RightPanelProps {
    variants: DesignState[];
    isGenerating: boolean;
    selectedVariant?: number;
    onVariantChange?: (index: number) => void;
    variantInfo?: Array<{
        timestamp: Date;
        prompt: string;
    }>;
}

export function RightPanel({
    variants,
    isGenerating,
    selectedVariant = 0,
    onVariantChange,
    variantInfo = [],
}: RightPanelProps) {
    const [hoveredSection, setHoveredSection] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
    const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
    const [mediaMap, setMediaMap] = useState<Record<string, string>>({});

    // Hooks MUST be at the top level
    const currentVariant = variants && variants.length > selectedVariant ? variants[selectedVariant] : null;

    useEffect(() => {
        if (!currentVariant?.sections) return;

        const keywords = new Set<string>();
        const globalKeywordCounts: Record<string, number> = {};

        currentVariant.sections.forEach((s, sectionIdx) => {
            const sectionKeywordCounts: Record<string, number> = {};
            const code = s.content?.code;
            if (!code) return;

            // Match images
            const imgMatches = Array.from(code.matchAll(/[?&](?:keyword|q)=([^"&' `\{\}]+)/gi));
            imgMatches.forEach((match: any) => {
                const rawKw = match[1];
                const count = sectionKeywordCounts[rawKw] || 0;
                keywords.add(`${rawKw}__S${sectionIdx}__${count}__image`);
                sectionKeywordCounts[rawKw] = count + 1;
            });

            // Match videos
            const videoMatches = Array.from(code.matchAll(/media-sync\.com\/video\?keyword=([^"&' `\{\}]+)/gi));
            videoMatches.forEach((match: any) => {
                const rawKw = match[1];
                const count = sectionKeywordCounts[rawKw] || 0;
                keywords.add(`${rawKw}__S${sectionIdx}__${count}__video`);
                sectionKeywordCounts[rawKw] = count + 1;
            });
        });


        const fetchMedia = async () => {
            for (const kwKey of Array.from(keywords)) {
                // kwKey format: "baseKw__sectionIndex__count__type"
                const [baseKw, idxStr, countStr, type] = kwKey.split('__');
                const uniqueIndex = parseInt(countStr || '0');

                if (mediaMap[kwKey]) continue;

                console.log(`🎥 [MEDIA_SYNC] Hydrating unique: ${baseKw} #${uniqueIndex} (${type})`);
                try {
                    const endpoint = type === 'video' ? '/api/videos' : '/api/images';
                    const res = await fetch(`${endpoint}?q=${encodeURIComponent(baseKw.replace(/_/g, ' '))}`);
                    if (!res.ok) throw new Error(`API returned ${res.status}`);

                    const data = await res.json();

                    if (Array.isArray(data.hits) && data.hits.length > 0) {
                        const hitIndex = uniqueIndex % data.hits.length;
                        const hit = data.hits[hitIndex];
                        const url = type === 'video' ? hit.url : hit.webformatURL;

                        if (url) {
                            console.log(`✅ [MEDIA_SYNC] Assigned ${type} #${hitIndex} for ${baseKw}`);
                            setMediaMap(prev => ({ ...prev, [kwKey]: url }));
                        }
                    }
                } catch (e) {
                    console.warn(`Silent failure fetching ${type} for:`, baseKw);
                }
            }
        };

        fetchMedia();
    }, [currentVariant, selectedVariant]);

    if (isGenerating) {
        return (
            <div className="h-full flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center">
                    <div className="inline-block w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                        Generating your website...
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        Using AI to create amazing designs
                    </p>
                </div>
            </div>
        );
    }

    // Show empty state
    if (!variants || variants.length === 0) {
        return (
            <div className="h-full flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center max-w-md px-8">
                    <div className="text-6xl mb-4">🎨</div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                        Ready to create something amazing?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Enter a prompt on the left to generate your beautiful website instantly.
                    </p>
                </div>
            </div>
        );
    }

    // Safety check for current variant
    if (!currentVariant || !currentVariant.sections) {
        return (
            <div className="h-full flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center">
                    <p className="text-red-600">Error loading design. Please try generating again.</p>
                </div>
            </div>
        );
    }

    const formatTimestamp = (timestamp: Date) => {
        const now = new Date();
        const diff = now.getTime() - new Date(timestamp).getTime();
        const minutes = Math.floor(diff / 60000);
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        return `${Math.floor(hours / 24)}d ago`;
    };



    // ... (existing code)

    const generateCode = (variant: DesignState) => {
        // 1. Collect all icons needed
        const usedIcons = new Set<string>();
        const addIcon = (icon: string) => usedIcons.add(icon);
        addIcon('Menu');
        addIcon('ArrowRight');

        // 2. Separate Component Definitions vs. Main JSX
        const componentDefinitions: string[] = [];
        const mainRenderJSX: string[] = [];
        const usedMotion = new Set<string>();
        const usedPolyfills = new Set<string>();
        let globalRenderCounts: Record<string, number> = {}; // Global counter for generation phase

        variant.sections.forEach((s, index) => {
            const content = s.content || {};

            // 🚀 AGENTIC MODE: Handle Raw Code from Coder Agent
            if (content.isRawCode && content.code) {
                // Determine a unique name for this section component (Sanitize hyphens)
                const sanitizedType = s.type.replace(/[^a-zA-Z0-9]/g, '_');
                const componentName = `Section_${index}_${sanitizedType}`;

                // CLEANUP: Remove imports and exports (Robust multi-line detection)
                let cleanCode = content.code
                    .replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '')
                    .replace(/export\s+default\s+/g, '')
                    .replace(/export\s+(?!const|function|let|var|class)/g, '')
                    .replace(/```(?:tsx|jsx|js)?/g, '')
                    .replace(/```/g, '');

                // FIX: AI often hallucinations "LucideIconName" instead of "IconName"
                // Matches <LucideChevronDown /> or {LucideChevronDown}
                cleanCode = cleanCode.replace(/Lucide([A-Z])/g, '$1');

                // DYNAMIC ICON DETECTION: Find tokens that look like Icons
                // Matches <IconName, {IconName}, icon={IconName}
                const iconMatches = [
                    ...cleanCode.matchAll(/<([A-Z][a-zA-Z0-9]+)/g),
                    ...cleanCode.matchAll(/[\{,]\s*([A-Z][a-zA-Z0-9]+)\s*[\},]/g),
                    ...cleanCode.matchAll(/icon\s*=\s*\{\s*([A-Z][a-zA-Z0-9]+)\s*\}/g)
                ];

                for (const match of iconMatches) {
                    const potentialIcon = match[1];
                    // Skip known non-icon PascalCase terms (Expanded for UI components)
                    const standardTags = new Set([
                        'React', 'useState', 'useEffect', 'useCallback', 'useRef', 'useMemo',
                        'useContext', 'useReducer', 'useId', 'motion', 'AnimatePresence',
                        'LayoutGroup', 'Fragment', 'Suspense', 'Card', 'Button', 'Image',
                        'Link', 'Box', 'Container', 'Badge', 'Avatar', 'Separator', 'Input',
                        'Label', 'Switch', 'Slider', 'Accordion', 'AccordionItem',
                        'AccordionTrigger', 'AccordionContent', 'AccordionHeader',
                        'Select', 'SelectItem', 'SelectTrigger', 'SelectContent', 'SelectValue',
                        'Dialog', 'DialogContent', 'DialogTrigger', 'DialogHeader', 'DialogTitle'
                    ]);

                    // Check if locally defined to avoid shadowing and undefined imports (Expanded regex)
                    const isLocallyDefined = new RegExp(`(?:function|const|let|var|class)\\s+${potentialIcon}\\b`).test(cleanCode)
                        || cleanCode.includes(`const { ${potentialIcon} }`)
                        || cleanCode.includes(`const [${potentialIcon}]`)
                        || cleanCode.includes(`function ${potentialIcon}(`);

                    // CRITICAL: Runtime check to see if the icon ACTUALLY exists in Lucide
                    // This prevents "undefined" imports if the AI hallucinates an icon like "Logo" or "Header"
                    const isValidIcon = (LucideIcons as any)[potentialIcon];

                    if (!standardTags.has(potentialIcon) && !potentialIcon.includes('_') && potentialIcon.length > 2 && !isLocallyDefined) {
                        if (isValidIcon) {
                            addIcon(potentialIcon);
                        } else {
                            // HALLUCINATION DETECTED: AI used an icon that doesn't exist (e.g. <DesignIcon />)
                            // We MUST sanitize the code to prevent "ReferenceError: DesignIcon is not defined"
                            // Replace specific component usage with a fallback
                            console.warn(`🚨 [SANITIZE] Replacing hallucinations: ${potentialIcon} -> HelpCircle`);

                            // Regex to replace <Icon /> and <Icon className="..." />
                            const tagRegex = new RegExp(`<${potentialIcon}(\\s|\\/|>)`, 'g');
                            cleanCode = cleanCode.replace(tagRegex, (match: string, separator: string) => `<HelpCircle${separator}`);

                            // Regex to replace closing tags </Icon> (CRITICAL FIX for nested errors)
                            const closingTagRegex = new RegExp(`<\\/${potentialIcon}>`, 'g');
                            cleanCode = cleanCode.replace(closingTagRegex, '</HelpCircle>');

                            // Regex to replace {Icon} usages (less common but possible)
                            const bracketRegex = new RegExp(`\\{${potentialIcon}\\}`, 'g');
                            cleanCode = cleanCode.replace(bracketRegex, '{HelpCircle}');

                            addIcon('HelpCircle'); // Ensure fallback is imported
                        }
                    }
                }

                // DYNAMIC MOTION DETECTION: Find motion components or hooks
                if (cleanCode.includes('motion') || cleanCode.includes('useScroll') || cleanCode.includes('useTransform') || cleanCode.includes('useSpring') || cleanCode.includes('AnimatePresence') || cleanCode.includes('useInView') || cleanCode.includes('useMotionValue')) {
                    if (cleanCode.includes('motion.')) usedMotion.add('motion');
                    if (cleanCode.includes('useScroll')) usedMotion.add('useScroll');
                    if (cleanCode.includes('useTransform')) usedMotion.add('useTransform');
                    if (cleanCode.includes('useSpring')) usedMotion.add('useSpring');
                    if (cleanCode.includes('useInView')) usedMotion.add('useInView');
                    if (cleanCode.includes('useMotionValue')) usedMotion.add('useMotionValue');
                    if (cleanCode.includes('AnimatePresence')) usedMotion.add('AnimatePresence');
                }

                // DYNAMIC POLYFILL DETECTION: Mark which components need definition
                if (cleanCode.includes('<Accordion') && !cleanCode.includes('function Accordion')) {
                    usedPolyfills.add('accordion');
                }
                if (cleanCode.includes('<Select') && !cleanCode.includes('function Select')) {
                    usedPolyfills.add('select');
                }

                // DYNAMIC MEDIA REPLACEMENT: Unique Tracking Map for SECTION scope
                const sectionMediaCounts: Record<string, number> = {};

                // Replace Images
                cleanCode = cleanCode.replace(/https:\/\/(?:images\.unsplash\.com|media-sync\.com\/photo)[^"'\`\{\}]*(?:keyword|q)=([^"&' \`\{\}]+)[^"'\`\{\}]*/gi, (match: string, keyword: string) => {
                    const count = sectionMediaCounts[keyword] || 0;
                    const uniqueKey = `${keyword}__S${index}__${count}__image`;
                    sectionMediaCounts[keyword] = count + 1;
                    if (mediaMap[uniqueKey]) return mediaMap[uniqueKey];
                    return resolveImageQuery(keyword.replace(/_/g, ' '), index + count);
                });

                // Replace Videos
                cleanCode = cleanCode.replace(/https:\/\/media-sync\.com\/video\?keyword=([^"&' \`\{\}]+)/gi, (match: string, keyword: string) => {
                    const count = sectionMediaCounts[keyword] || 0;
                    const uniqueKey = `${keyword}__S${index}__${count}__video`;
                    sectionMediaCounts[keyword] = count + 1;
                    return mediaMap[uniqueKey] || 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-4070-large.mp4'; // Stable fallback video
                });

                // DEFENSIVE SANITIZER: Prevent crashes from undefined props (keyword, etc.)
                // Replaces keyword.replace with (keyword || "").replace
                cleanCode = cleanCode.replace(/(\bkeyword\b)\.(replace|toUpperCase|toLowerCase|split|match)/g, '($1 || "") . $2');
                // This prevents "Card has already been declared" if the AI defines a local Card helper.
                const decls = Array.from(cleanCode.matchAll(/(?:function|const|let|var|class)\s+([A-Z][a-zA-Z0-9]*)\b/g));
                const uniquePrefix = `S${index}_`;
                let mainLocalName = '';

                // Filter unique names to rename (Skip React and constants)
                const namesToRename = Array.from(new Set(decls.map((m: any) => m[1])))
                    .filter(name => name !== 'React' && !/^[A-Z0-9_]+$/.test(name));

                for (const name of namesToRename) {
                    const uniqueName = `${uniquePrefix}${name}`;
                    cleanCode = cleanCode.replace(new RegExp(`\\b${name}\\b`, 'g'), uniqueName);
                    // Heuristic: The last renamed declaration is often the main entry point
                    mainLocalName = uniqueName;
                }

                if (mainLocalName) {
                    // Use the last-declared component as the entry point for this section
                    cleanCode += `\nconst ${componentName} = ${mainLocalName};`;
                } else {
                    // Fallback to wrapping as a component if no function/const found
                    cleanCode = `function ${componentName}() {\n  return (\n    <>\n      ${cleanCode}\n    </>\n  );\n}`;
                }

                componentDefinitions.push(`// --- ${s.type.toUpperCase()} ---\n${cleanCode}`);
                mainRenderJSX.push(`<${componentName} />`);
                return;
            }

            // ERROR HANDLING
            if (content.isRawCode && content.error) {
                mainRenderJSX.push(
                    `<section className="py-20 text-center text-red-500">
                        <h3 className="font-bold">Generation Failed for ${s.type}</h3>
                        <p>${content.error}</p>
                    </section>`
                );
                return;
            }

            // ... LEGACY JSON RENDERING (Keep existing logic but wrap as inline JSX for now) ...
            // Simplified for brevity in this fix:
            // In a full implementation, we'd also hoist these or keep them inline. 
            // For now, let's just push the inline JSX as we did before, but wrap it in a fragment or section.

            // HERO (Legacy)
            if (s.type === 'hero') {
                mainRenderJSX.push(`
      <section className="py-24 px-6 md:px-12 relative overflow-hidden bg-[${variant.palette.background}]" style={{ fontFamily: '${variant.typography?.headingFont || 'sans-serif'}' }}>
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          ${content.badge ? `<span className="px-3 py-1 rounded-full text-xs font-medium mb-6 bg-[${variant.palette.primary}]/10 text-[${variant.palette.primary}] border border-[${variant.palette.primary}]/20">${content.badge}</span>` : ''}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[${variant.palette.text}] leading-tight">
            ${content.headline}
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-80 max-w-3xl text-[${variant.palette.text}]">
            ${content.subheadline}
          </p>
          <div className="flex gap-4">
             ${content.ctaPrimary ? `<Button className="px-8 py-6 rounded-full text-lg shadow-lg hover:scale-105 transition-transform bg-[${variant.palette.primary}] hover:bg-[${variant.palette.primary}]/90 text-white">${content.ctaPrimary}</Button>` : ''}
          </div>
        </div>
      </section>`);
            }
            // ... (Other legacy sections would go here in mainRenderJSX) ...
            // For safety and brevity, if it's not raw code, we perform a generic fallback render
            else {
                mainRenderJSX.push(`
      <section className="py-20 px-6 bg-[${variant.palette.background}]">
        <div className="max-w-5xl mx-auto text-center">
           <h2 className="text-3xl font-bold mb-4 text-[${variant.palette.text}]">${content.headline || s.type.toUpperCase()}</h2>
           <p className="opacity-80 text-[${variant.palette.text}]">${content.subheadline || content.content || 'Content goes here...'}</p>
        </div>
      </section>`);
            }
        });

        // 3. GENERATE GLOBAL POLYFILLS
        let polyfillCode = '';
        if (usedPolyfills.has('accordion')) {
            polyfillCode += `
// --- Accordion Polyfill ---
const Accordion = ({ children, className, open, onToggle }: any) => <div className={\`space-y-2 \${className || ''}\`}>{React.Children.map(children, (child: any) => React.isValidElement(child) ? React.cloneElement(child as any, { open, onToggle }) : child)}</div>;
const AccordionItem = ({ children, className }: any) => <div className={\`border rounded-lg \${className || ''}\`}>{children}</div>;
const AccordionHeader = ({ children, className, onClick }: any) => <button onClick={onClick} className={\`w-full text-left p-4 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex justify-between items-center \${className || ''}\`}>{children}</button>;
const AccordionTrigger = ({ children, className }: any) => <div className={\` \${className || ''}\`}>{children}</div>;
const AccordionContent = ({ children, className, open }: any) => open ? <div className={\`p-4 border-t \${className || ''}\`}>{children}</div> : null;
`;
        }
        if (usedPolyfills.has('select')) {
            polyfillCode += `
// --- Select Polyfill ---
const Select = ({ children }: any) => <div className="relative inline-block w-full">{children}</div>;
const SelectTrigger = ({ children, className }: any) => <button className={\`w-full border p-2 rounded flex justify-between \${className}\`}>{children}</button>;
const SelectContent = ({ children }: any) => <div className="absolute top-full mt-1 w-full border bg-white shadow-lg rounded z-50">{children}</div>;
const SelectItem = ({ children, value }: any) => <div className="p-2 hover:bg-gray-100 cursor-pointer">{children}</div>;
const SelectValue = ({ placeholder }: any) => <span>{placeholder}</span>;
`;
        }

        return `// ⚡️ Generated by NUTS AI
// Style: ${variant.metadata?.style || 'Modern'}

import React, { useState, useEffect, useCallback, useRef, useMemo, useContext, useReducer } from 'react';
import {
  ${Array.from(usedIcons).join(',\n  ')}
} from 'lucide-react';
${usedMotion.size > 0 ? `import { ${Array.from(usedMotion).join(', ')} } from 'framer-motion';` : ''}

// --- BASE UI COMPONENTS (Self-contained for Preview) ---
${polyfillCode}
const Button = ({ children, className = "", variant = "default", ...props }: any) => {
  const baseStyles = "inline-flex items-center justify-center rounded-xl text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 py-3 px-6 active:scale-95";
  const variants: any = {
    default: "bg-[var(--primary)] text-white hover:brightness-110 shadow-sm",
    outline: "border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)]/5",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-[var(--primary)] underline-offset-4 hover:underline",
  };
  return (
    <button className={\`\${baseStyles} \${variants[variant] || variants.default} \${className}\`} {...props}>
      {children}
    </button>
  );
};

// --- MOCK NEXT.JS COMPONENTS (For Sandpack Compatibility) ---
const Link = ({ href, children, className, ...props }: any) => (
  <a href={href} className={className} {...props}>
    {children}
  </a>
);

const Image = ({ src, alt, width, height, className, ...props }: any) => (
  <img 
    src={src} 
    alt={alt || "Image"} 
    className={className} 
    style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' }} 
    {...props} 
  />
);

const Card = ({ children, className = "", ...props }: any) => (
  <div className={\`rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-black/20 backdrop-blur-sm text-card-foreground shadow-xl shadow-black/5 \${className}\`} {...props}>{children}</div>
);

// --- SUB-COMPONENTS (Generated by AI) ---
${componentDefinitions.join('\n\n')}

// --- MAIN PAGE ---
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[${variant.palette.background}] text-[${variant.palette.text}]" style={{
        "--primary": "${variant.palette.primary}",
        "--primary-foreground": "#ffffff",
        "--background": "${variant.palette.background}",
        "--text": "${variant.palette.text}",
        "--card": "${variant.palette.surface || variant.palette.background}",
        "--border": "rgba(255,255,255,0.1)"
    } as any}>
      {/* Navigation */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto relative z-20">
        <div className="font-bold text-2xl tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: "${variant.palette.primary}" }} />
            ${variant.metadata?.title || 'Brand'}
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-[var(--primary)] transition-colors">Services</a>
            <a href="#about" className="hover:text-[var(--primary)] transition-colors">About</a>
            <a href="#contact" className="hover:text-[var(--primary)] transition-colors">Contact</a>
        </div>
        <Button className="rounded-full">Get Started</Button>
      </nav>

      <main>
        ${mainRenderJSX.join('\n')}
      </main>

      {/* Footer */}
      <footer className="py-12 text-center opacity-50 text-sm">
        © ${new Date().getFullYear()} ${variant.metadata?.title || 'Company'}. All rights reserved.
      </footer>
    </div>
  );
}
`;
    };



    return (
        <div className="flex-1 flex flex-col h-full bg-gray-50 dark:bg-gray-900 font-sans transition-all duration-500">
            {/* Header: More Compact & Premium */}
            <div className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md px-6 py-3 flex items-center justify-between sticky top-0 z-30">
                <div className="flex items-center gap-4">
                    <div>
                        <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                            Design Variant {selectedVariant + 1}
                        </h2>
                        <p className="text-[10px] text-gray-500 font-mono mt-0.5 uppercase tracking-widest">
                            {currentVariant.metadata?.style || 'Modern'} Concept • {currentVariant.sections?.length || 0} Sections
                        </p>
                    </div>

                    {/* Device Toggle */}
                    <div className="h-8 flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg ml-4">
                        <button
                            onClick={() => setDevice('desktop')}
                            className={`px-3 flex items-center gap-2 rounded-md transition-all ${device === 'desktop' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <span className="text-xs font-medium">Desktop</span>
                        </button>
                        <button
                            onClick={() => setDevice('mobile')}
                            className={`px-3 flex items-center gap-2 rounded-md transition-all ${device === 'mobile' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <span className="text-xs font-medium">Mobile</span>
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* View Toggles */}
                    <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg flex text-xs font-bold">
                        <button
                            onClick={() => setActiveTab('preview')}
                            className={`px-4 py-1.5 rounded-md transition-all ${activeTab === 'preview' ? 'bg-white dark:bg-gray-700 shadow text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            PREVIEW
                        </button>
                        <button
                            onClick={() => setActiveTab('code')}
                            className={`px-4 py-1.5 rounded-md transition-all ${activeTab === 'code' ? 'bg-white dark:bg-gray-700 shadow text-purple-600 dark:text-purple-400' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            CODE
                        </button>
                    </div>

                    {/* Variant Tabs */}
                    {variants.length > 1 && onVariantChange && (
                        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                            {variants.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => onVariantChange(index)}
                                    className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold transition-all ${selectedVariant === index ? 'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Content Area: Maximized */}
            {/* Content Area: Maximized */}
            <div className={`flex-1 overflow-y-auto relative flex justify-center bg-gray-50 dark:bg-gray-900 border-none`}>
                {activeTab === 'preview' ? (
                    <div
                        className={`transition-all duration-500 shadow-2xl bg-white border border-gray-200 dark:border-gray-800 ${device === 'mobile' ? 'w-[375px] h-[812px] min-h-[812px] rounded-[3rem] border-[12px] border-gray-900 dark:border-black my-4 mx-auto shadow-blue-500/10 overflow-hidden' : 'w-full min-h-screen'}`}
                    >
                        {/* 🚀 SANDPACK INTEGRATION */}
                        <div className="h-full w-full">
                            <ErrorBoundary>
                                <SandpackRenderer code={generateCode(currentVariant)} />
                            </ErrorBoundary>
                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0 bg-[#0d1117] text-gray-300 overflow-auto">
                        <pre className="p-8 font-mono text-sm leading-relaxed text-blue-100 selection:bg-blue-500/30">
                            {generateCode(currentVariant)}
                        </pre>
                    </div>
                )}
            </div>

            {/* Footer Actions: Compact */}
            <div className="px-6 py-3 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-[10px]">
                <div className="text-gray-400 font-medium">
                    ✨ AI Generated {variantInfo[selectedVariant] ? formatTimestamp(variantInfo[selectedVariant].timestamp) : ''} • {variantInfo[selectedVariant] ? Math.round((Date.now() - new Date(variantInfo[selectedVariant].timestamp).getTime()) / 1000) : 0}s latency
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            navigator.clipboard.writeText(generateCode(currentVariant));
                            alert('Code copied to clipboard!');
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-bold uppercase tracking-wider"
                    >
                        📋 Copy
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-all shadow-lg active:scale-95 font-bold uppercase tracking-wider">
                        ⚡️ Deploy
                    </button>
                </div>
            </div>
        </div>
    );
}
