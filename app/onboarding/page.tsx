'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';

interface StepField {
    name: string;
    label: string;
    placeholder: string;
    suggestions?: string[];
}

interface Step {
    id: string;
    title: string;
    description: string;
    fields: StepField[];
}

// Define the steps and their fields
const STEPS: Step[] = [
    {
        id: 'intro',
        title: "Let's get to know you",
        description: "To build the perfect website, we need to understand your business.",
        fields: []
    },
    {
        id: 'name',
        title: "What is your business name?",
        description: "This will be the main title of your site.",
        fields: [
            { name: 'businessName', label: 'Business Name', placeholder: 'e.g., Acme Corp, Dr. Smith Dental' }
        ]
    },
    {
        id: 'type',
        title: "What type of business is it?",
        description: "This helps us structure the content.",
        fields: [
            {
                name: 'businessType',
                label: 'Business Type',
                placeholder: 'e.g., Dental Clinic, Marketing Agency, SaaS',
                suggestions: ['SaaS', 'Agency', 'Restaurant', 'Clinic', 'Portfolio', 'E-commerce']
            }
        ]
    },
    {
        id: 'role',
        title: "What is your role?",
        description: "So we can personalize the experience.",
        fields: [
            {
                name: 'role',
                label: 'Your Role / Designation',
                placeholder: 'e.g., Founder, Marketing Manager, Owner'
            }
        ]
    },
    {
        id: 'goal',
        title: "What is your main goal?",
        description: "What do you want visitors to do on your site?",
        fields: [
            {
                name: 'goal',
                label: 'Primary Goal',
                placeholder: 'e.g., Book appointments, Sell products, Get leads',
                suggestions: ['Get more leads', 'Book appointments', 'Sell products', 'Showcase portfolio', 'Provide information']
            }
        ]
    }
];

export default function OnboardingPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        businessName: '',
        businessType: '',
        role: '',
        goal: ''
    });

    const handleNext = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            // Finish
            finishOnboarding();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const finishOnboarding = () => {
        localStorage.setItem('nuts_business_profile', JSON.stringify(formData));
        router.push('/app');
    };

    const stepData = STEPS[currentStep];
    const isIntro = stepData.id === 'intro';

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/20 blur-[120px]" />
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px]" />
            </div>

            <Card className="relative w-full max-w-lg p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 shadow-2xl z-10">
                <div className="mb-8">
                    <div className="flex gap-1 mb-6 justify-center">
                        {STEPS.map((_, i) => (
                            <div
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-300 ${i <= currentStep ? 'w-8 bg-blue-600' : 'w-2 bg-gray-200 dark:bg-gray-700'
                                    }`}
                            />
                        ))}
                    </div>

                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                                {stepData.title}
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 text-center mb-8">
                                {stepData.description}
                            </p>

                            <div className="space-y-4">
                                {stepData.fields.map(field => (
                                    <div key={field.name} className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {field.label}
                                        </label>
                                        <input
                                            type="text"
                                            value={(formData as any)[field.name]}
                                            onChange={(e) => handleChange(field.name, e.target.value)}
                                            placeholder={field.placeholder}
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            autoFocus
                                        />
                                        {field.suggestions && (
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {field.suggestions.map(s => (
                                                    <button
                                                        key={s}
                                                        onClick={() => handleChange(field.name, s)}
                                                        className="px-3 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                                                    >
                                                        {s}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {isIntro && (
                                <div className="flex justify-center mt-8">
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg ring-4 ring-white dark:ring-gray-800">
                                        🚀
                                    </div>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-between items-center mt-8">
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        disabled={currentStep === 0}
                        className={currentStep === 0 ? 'invisible' : ''}
                    >
                        Back
                    </Button>
                    <Button
                        onClick={handleNext}
                        disabled={!isIntro && stepData.fields.some(f => !(formData as any)[f.name])}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
                    >
                        {currentStep === STEPS.length - 1 ? 'Start Builder' : 'Next'}
                    </Button>
                </div>
            </Card>
        </div>
    );
}
