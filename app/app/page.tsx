'use client';

import { useState } from 'react';
import { LeftPanel } from '@/components/builder/LeftPanel';
import { RightPanel } from '@/components/builder/RightPanel';

interface Variant {
    id: string;
    timestamp: Date;
    prompt: string;
    spec: any; // The DesignSpec (strict schema)
    designState: any; // Legacy format for renderer
    label?: string;
}

export default function BuilderPage() {
    const [variants, setVariants] = useState<Variant[]>([]);
    const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);
    const [projectId, setProjectId] = useState<string | null>(null);
    const [lastPrompt, setLastPrompt] = useState('');
    const [debugInfo, setDebugInfo] = useState<any>(null);

    const handleGenerate = async (request: any) => {
        setIsGenerating(true);
        setLastPrompt(request.prompt);
        setDebugInfo(null);

        try {
            console.log('🎨 Generating 3 variants...');

            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(request),
            });

            const data = await response.json();

            if (!response.ok) {
                setDebugInfo({
                    status: response.status,
                    error: data.error,
                    details: data.details,
                    snippet: JSON.stringify(data, null, 2).substring(0, 500)
                });
                throw new Error(data.error || 'Generation failed');
            }

            console.log('✅ 3 Variants received');
            setDebugInfo({
                status: 200,
                model: data.debug?.model,
                latency: data.debug?.latencyMs + 'ms',
                seeds: data.debug?.seeds
            });

            // Map API variants to Frontend Variants (store BOTH spec and designState)
            const newVariants: Variant[] = data.variants.map((v: any) => ({
                id: v.id,
                timestamp: new Date(),
                prompt: request.prompt,
                spec: v.spec, // Store the strict DesignSpec
                designState: v.designState, // Store legacy format
                label: v.label
            }));

            console.log('🔍 Frontend Variants Map:', newVariants);
            if (newVariants.length > 0) {
                console.log('  > First Variant Metadata:', newVariants[0].designState?.metadata);
            }

            // Replace existing variants with new set (per "Generate 3 variants" logic)
            setVariants(newVariants);
            setSelectedVariantIndex(0);
            setProjectId(data.projectId);

        } catch (error) {
            console.error('❌ Generation failed:', error);
            alert(`Failed to generate website: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setIsGenerating(false);
        }
    };

    const [isRefining, setIsRefining] = useState(false);
    const [refineStatus, setRefineStatus] = useState<string | null>(null);
    const [refineDebug, setRefineDebug] = useState<any>(null);

    const handleRefine = async (refinementPrompt: string) => {
        if (variants.length === 0) {
            setRefineStatus('No design to refine. Generate a design first.');
            return;
        }

        setIsRefining(true);
        setRefineStatus('Refining...');
        setRefineDebug(null);

        try {
            const currentVariant = variants[selectedVariantIndex];

            console.log('🔧 Refining variant:', {
                activeVariantIndex: selectedVariantIndex,
                variantId: currentVariant.id,
                variantLabel: currentVariant.label,
                prompt: refinementPrompt
            });

            const response = await fetch('/api/refine', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: refinementPrompt,
                    currentSpec: currentVariant.spec || currentVariant.designState,
                    activeVariantIndex: selectedVariantIndex,
                    projectId: projectId,
                    variantId: currentVariant.id
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                console.error('❌ Refinement Error:', data.error);
                setRefineStatus(`Error: ${data.error || 'Refinement failed'}`);
                setRefineDebug({
                    error: data.error,
                    details: data.details,
                    status: response.status
                });
                throw new Error(data.error || 'Refinement failed');
            }

            console.log('✅ Refinement successful:', data);

            // CRITICAL: Update ONLY the active variant
            const updatedVariants = [...variants];
            updatedVariants[selectedVariantIndex] = {
                ...currentVariant,
                spec: data.updatedSpec,
                designState: data.updatedSpec,
                timestamp: new Date()
            };
            setVariants(updatedVariants);

            setRefineStatus('✓ Refinement applied successfully');
            setRefineDebug({
                success: true,
                activeVariantIndex: selectedVariantIndex,
                variantId: currentVariant.id,
                targetSections: data.debug?.targetSections || [],
                changedPaths: data.debug?.changedPaths || [],
                heroLayoutBefore: data.debug?.heroLayoutBefore,
                heroLayoutAfter: data.debug?.heroLayoutAfter
            });

            // Scroll preview to top to show hero changes
            setTimeout(() => {
                const previewElement = document.querySelector('[data-preview-container]');
                if (previewElement) {
                    previewElement.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }, 100);

        } catch (error) {
            console.error('❌ Refinement failed:', error);
            setRefineStatus(`Failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            console.log('🏁 Refinement process completed, resetting state');
            setIsRefining(false);
            // Safety reset for unresponsive button issues
            setTimeout(() => {
                setRefineStatus(null);
                setIsRefining(false);
            }, 3000);
        }
    };

    // Get design states for RightPanel
    const designStates = variants.map(v => v.designState);

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            <LeftPanel
                onGenerate={handleGenerate}
                onRefine={handleRefine}
                isGenerating={isGenerating}
                isRefining={isRefining}
                refineStatus={refineStatus}
                refineDebug={refineDebug}
                hasProject={variants.length > 0}
                projectId={projectId}
                lastPrompt={lastPrompt}
                variantCount={variants.length}
                debugInfo={debugInfo}
            />
            <RightPanel
                variants={designStates}
                isGenerating={isGenerating}
                selectedVariant={selectedVariantIndex}
                onVariantChange={setSelectedVariantIndex}
                variantInfo={variants.map(v => ({
                    timestamp: v.timestamp,
                    prompt: v.prompt,
                }))}
            />
        </div>
    );
}
