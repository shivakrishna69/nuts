'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionType } from '@/lib/types';

interface LeftPanelProps {
    onGenerate: (request: any) => void;
    onRefine: (prompt: string) => void;
    isGenerating: boolean;
    isRefining?: boolean;
    refineStatus?: string | null;
    refineDebug?: any;
    hasProject: boolean;
    projectId: string | null;
    lastPrompt?: string;
    variantCount?: number;
    debugInfo?: any;
}

const WEBSITE_TYPES: { value: string; label: string }[] = [
    { value: 'saas', label: 'SaaS' },
    { value: 'agency', label: 'Agency' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'portfolio', label: 'Portfolio' },
    { value: 'restaurant', label: 'Restaurant' },
    { value: 'clinic', label: 'Clinic / Healthcare' },
    { value: 'realestate', label: 'Real Estate' },
    { value: 'event', label: 'Event' },
    { value: 'blog', label: 'Blog' },
    { value: 'dashboard', label: 'Dashboard' },
];

const STYLES: { value: string; label: string }[] = [
    { value: 'minimal', label: 'Minimal' },
    { value: 'modern', label: 'Modern' },
    { value: 'premium', label: 'Premium' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'glass', label: 'Glass' },
    { value: 'dark', label: 'Dark' },
    { value: 'corporate', label: 'Corporate' },
];

const SECTIONS: { value: string; label: string }[] = [
    { value: 'hero', label: 'Hero' },
    { value: 'about', label: 'About' },
    { value: 'portfolio', label: 'Portfolio' },
    { value: 'features', label: 'Features' },
    { value: 'pricing', label: 'Pricing' },
    { value: 'testimonials', label: 'Testimonials' },
    { value: 'cta', label: 'CTA' },
    { value: 'faq', label: 'FAQ' },
    { value: 'contact', label: 'Contact' },
    { value: 'footer', label: 'Footer' },
];

interface BusinessProfile {
    businessName: string;
    businessType: string;
    role: string;
    goal: string;
}

interface HistoryItem {
    id: string;
    prompt: string;
    websiteType: string;
    style: string;
    sections: string[];
    timestamp: number;
}

export function LeftPanel({
    onGenerate,
    onRefine,
    isGenerating,
    isRefining = false,
    refineStatus = null,
    refineDebug = null,
    hasProject,
    lastPrompt = '',
    variantCount = 0,
    debugInfo = null,
}: LeftPanelProps) {
    const [prompt, setPrompt] = useState('');
    const [refinementPrompt, setRefinementPrompt] = useState('');
    const [websiteType, setWebsiteType] = useState('saas');
    const [style, setStyle] = useState('modern');
    const [selectedSections, setSelectedSections] = useState<string[]>(['hero', 'features', 'pricing', 'cta', 'footer']);
    const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [showFullHistory, setShowFullHistory] = useState(false);

    // Load business profile and history on mount (Client-side only)
    useEffect(() => {
        const storedProfile = localStorage.getItem('nuts_business_profile');
        if (storedProfile) {
            try {
                const parsed = JSON.parse(storedProfile);
                setBusinessProfile(parsed);
                if (parsed.businessType) {
                    const match = WEBSITE_TYPES.find(t => t.label.toLowerCase().includes(parsed.businessType.toLowerCase()) || parsed.businessType.toLowerCase().includes(t.value));
                    if (match) setWebsiteType(match.value);
                }
            } catch (e) {
                console.error('Failed to parse business profile');
            }
        }

        const storedHistory = localStorage.getItem('nuts_prompt_history');
        if (storedHistory) {
            try {
                setHistory(JSON.parse(storedHistory));
            } catch (e) {
                console.error('Failed to parse history');
            }
        }
    }, []);

    const toggleSection = (section: string) => {
        setSelectedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const handleGenerate = () => {
        if (!prompt.trim()) {
            alert('Please enter a prompt');
            return;
        }

        if (selectedSections.length === 0) {
            alert('Please select at least one section');
            return;
        }

        const request = {
            prompt: prompt.trim(),
            websiteType,
            style,
            sections: selectedSections,
            businessProfile
        };

        // Save to history
        const newHistoryItem: HistoryItem = {
            id: Math.random().toString(36).substring(7),
            ...request,
            timestamp: Date.now()
        };

        const updatedHistory = [newHistoryItem, ...history.filter(h => h.prompt !== request.prompt)].slice(0, 200);
        setHistory(updatedHistory);
        localStorage.setItem('nuts_prompt_history', JSON.stringify(updatedHistory));

        onGenerate(request);
    };

    const selectHistoryItem = (item: HistoryItem) => {
        setPrompt(item.prompt);
        setWebsiteType(item.websiteType || 'saas');
        setStyle(item.style || 'modern');
        setSelectedSections(item.sections || ['hero', 'features', 'footer']);
    };

    const handleRefine = () => {
        if (!refinementPrompt.trim()) {
            alert('Please enter a refinement prompt');
            return;
        }

        onRefine(refinementPrompt.trim());
        setRefinementPrompt('');
    };

    return (
        <div className="w-96 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col h-full overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    🎨 AI Website Builder
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Powered by OpenAI • {variantCount}/5 variants
                </p>
            </div>

            <div className="flex-1 p-6 space-y-6">
                {/* Last Prompt Display */}
                {lastPrompt && (
                    <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                        <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2">
                            LAST PROMPT
                        </div>
                        <div className="text-sm text-gray-700 dark:text-gray-300 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                            {lastPrompt}
                        </div>
                    </Card>
                )}

                {/* Main Prompt */}
                <div>
                    {/* Business Badge */}
                    {businessProfile && (
                        <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/10 dark:to-blue-900/10 border border-purple-100 dark:border-purple-800 rounded-lg">
                            <div className="flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">
                                <span>🏢 Designing for:</span>
                                <span>{businessProfile.businessName}</span>
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">
                                Goal: "{businessProfile.goal}"
                            </div>
                        </div>
                    )}

                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Describe your website
                    </label>
                    <Textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Example: Create a modern clinic website with healthcare images. Add an about section with left image and right text, portfolio section to showcase our services, and a contact form."
                        rows={6}
                        className="w-full"
                        disabled={isGenerating}
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        💡 Be specific! Mention images, layout, sections, and style.
                    </p>
                </div>

                {/* Prompt History Section */}
                <div className="flex-1 flex flex-col min-h-0 border-t border-gray-100 dark:border-gray-800 pt-6">
                    <div className="flex items-center justify-between mb-3">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Recent Prompts
                        </label>
                        {history.length > 0 && (
                            <button
                                onClick={() => {
                                    setHistory([]);
                                    localStorage.removeItem('nuts_prompt_history');
                                }}
                                className="text-[10px] uppercase tracking-wider font-bold text-gray-400 hover:text-red-500 transition-colors"
                            >
                                Clear History
                            </button>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 -mr-2 custom-scrollbar max-h-[400px]">
                        {history.length === 0 ? (
                            <div className="py-8 text-center border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-xl">
                                <div className="text-2xl mb-2">⏳</div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Your generation history will appear here.
                                </p>
                            </div>
                        ) : (
                            <>
                                {(showFullHistory ? history : history.slice(0, 3)).map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => selectHistoryItem(item)}
                                        className={`w-full text-left p-3 rounded-xl border transition-all duration-200 group ${prompt === item.prompt
                                            ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800 ring-1 ring-blue-500/20'
                                            : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <Badge variant="secondary" className="text-[9px] px-1.5 py-0">
                                                {item.websiteType} • {item.style}
                                            </Badge>
                                            <span className="text-[9px] text-gray-400 font-mono">
                                                {new Date(item.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 leading-relaxed font-medium">
                                            {item.prompt}
                                        </p>
                                        <div className="flex gap-1 mt-2 flex-wrap">
                                            {item.sections.slice(0, 3).map(s => (
                                                <span key={s} className="text-[9px] bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-1 rounded uppercase tracking-tighter">
                                                    {s}
                                                </span>
                                            ))}
                                            {item.sections.length > 3 && (
                                                <span className="text-[9px] text-gray-400">+{item.sections.length - 3} more</span>
                                            )}
                                        </div>
                                    </button>
                                ))}

                                {history.length > 3 && (
                                    <button
                                        onClick={() => setShowFullHistory(!showFullHistory)}
                                        className="w-full py-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-lg transition-colors border border-dashed border-blue-200 dark:border-blue-800"
                                    >
                                        {showFullHistory ? 'Show Less' : `Show History (${history.length - 3} more)`}
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>

                {/* Generate Button */}
                <Button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    size="lg"
                >
                    {isGenerating ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                            Generating...
                        </>
                    ) : (
                        <>
                            ✨ Generate Website
                        </>
                    )}
                </Button>

                {/* Generation Debug Panel */}
                {debugInfo && (
                    <details className="mt-3">
                        <summary className="cursor-pointer text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 flex items-center gap-2">
                            <span>🔍 OpenAI Proof</span>
                            {debugInfo.providerUsed === 'openai' && (
                                <Badge variant="primary" className="text-xs">✓ OpenAI</Badge>
                            )}
                            {debugInfo.providerUsed === 'fallback' && (
                                <Badge variant="secondary" className="text-xs">⚠ Fallback</Badge>
                            )}
                        </summary>
                        <Card className="mt-2 p-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                            <div className="space-y-2 text-xs font-mono">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Provider:</span>
                                    <span className={`font-semibold ${debugInfo.providerUsed === 'openai'
                                        ? 'text-green-600 dark:text-green-400'
                                        : 'text-orange-600 dark:text-orange-400'
                                        }`}>
                                        {debugInfo.providerUsed || 'unknown'}
                                    </span>
                                </div>
                                {debugInfo.requestId && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Request ID:</span>
                                        <span className="text-gray-900 dark:text-gray-100 truncate max-w-[200px]" title={debugInfo.requestId}>
                                            {debugInfo.requestId}
                                        </span>
                                    </div>
                                )}
                                {debugInfo.nonce && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Nonce:</span>
                                        <span className="text-gray-900 dark:text-gray-100">
                                            {debugInfo.nonce.substring(0, 12)}...
                                        </span>
                                    </div>
                                )}
                                {debugInfo.model && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Model:</span>
                                        <span className="text-gray-900 dark:text-gray-100">{debugInfo.model}</span>
                                    </div>
                                )}
                                {debugInfo.latency && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Latency:</span>
                                        <span className="text-gray-900 dark:text-gray-100">{debugInfo.latency}</span>
                                    </div>
                                )}
                                {debugInfo.fallbackReason && (
                                    <div className="mt-2 p-2 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded">
                                        <div className="text-orange-700 dark:text-orange-300 font-semibold mb-1">Fallback Reason:</div>
                                        <div className="text-orange-600 dark:text-orange-400">{debugInfo.fallbackReason}</div>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </details>
                )}


                {/* Refinement Section */}
                {hasProject && (
                    <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Refine Current Design
                        </label>

                        {/* Status Message */}
                        {refineStatus && (
                            <div className={`mb-3 p-3 rounded-lg text-sm ${refineStatus.includes('✓') || refineStatus.includes('success')
                                ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800'
                                : refineStatus.includes('Error') || refineStatus.includes('Failed')
                                    ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
                                    : 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                                }`}>
                                {refineStatus}
                            </div>
                        )}

                        <Textarea
                            value={refinementPrompt}
                            onChange={(e) => setRefinementPrompt(e.target.value)}
                            placeholder="Example: Change hero banner: left side content, right side image. Make headline bolder and add two CTAs."
                            rows={3}
                            className="w-full mb-3"
                            disabled={isGenerating || isRefining}
                        />
                        <Button
                            onClick={handleRefine}
                            disabled={isGenerating || isRefining || !refinementPrompt.trim()}
                            variant="secondary"
                            className="w-full"
                        >
                            {isRefining ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent mr-2" />
                                    Refining...
                                </>
                            ) : (
                                '🔄 Refine Design'
                            )}
                        </Button>

                        {/* Debug Panel */}
                        {refineDebug && (
                            <details className="mt-3 text-xs">
                                <summary className="cursor-pointer text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200">
                                    🐛 Refine Debug
                                </summary>
                                <div className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 font-mono">
                                    <pre className="whitespace-pre-wrap text-xs">
                                        {JSON.stringify(refineDebug, null, 2)}
                                    </pre>
                                </div>
                            </details>
                        )}

                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            💡 Refines the current variant in-place
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
