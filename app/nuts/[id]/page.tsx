'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { DesignState } from '@/lib/types';
import { Card } from '@/components/ui/Card';

export default function EditorPage() {
    const params = useParams();
    const projectId = params.id as string;
    const [designState, setDesignState] = useState<DesignState | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (projectId) {
            fetchProject();
        }
    }, [projectId]);

    const fetchProject = async () => {
        try {
            const response = await fetch(`/api/projects/${projectId}`);
            const project = await response.json();
            setDesignState(JSON.parse(project.designStateJSON));
        } catch (error) {
            console.error('Failed to fetch project:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <div className="animate-spin h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p>Loading editor...</p>
                </div>
            </div>
        );
    }

    if (!designState) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">Project not found</h2>
                    <p className="text-gray-600">The project you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
            {/* Layers Panel (Left) */}
            <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-4">
                <h3 className="font-bold mb-4">Layers</h3>
                <div className="space-y-2">
                    {designState.sections?.map((section) => (
                        <div
                            key={section.id}
                            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm capitalize">{section.type}</span>
                                {section.locked && <span className="text-xs">🔒</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Canvas */}
            <div className="flex-1 overflow-y-auto p-8">
                <div className="max-w-6xl mx-auto">
                    <Card variant="premium" className="overflow-hidden">
                        <div className="space-y-0">
                            {designState.sections?.map((section) => (
                                <div
                                    key={section.id}
                                    className="min-h-[200px] flex items-center justify-center p-8 border-b last:border-b-0 border-gray-200 dark:border-gray-800"
                                    style={section.styles}
                                >
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold mb-2 capitalize">{section.type}</h3>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            {section.content?.headline || `${section.type} section content`}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Properties Panel (Right) */}
            <div className="w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 p-4">
                <h3 className="font-bold mb-4">Properties</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Select an element to edit its properties
                </p>
            </div>
        </div>
    );
}
