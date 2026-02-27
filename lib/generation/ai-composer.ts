import { DesignSpec } from '../design-spec';
import {
  runStrategicArchitect,
  runStructuralArchitect,
  runVisualMaster,
  runEngineeringLead,
  runQATester
} from '../agent/expert-agents';
import { AgentContext, EngineeringOutput, QAOutput } from '../agent/types';
import { resolveImageQuery } from '../media/freeImages';

interface GenerationContext {
  prompt: string;
  websiteType: string;
  style: string;
  sections?: string[];
  businessProfile?: any;
}

interface GenerationResponse {
  variants: DesignSpec[];
  debug: any;
}

/**
 * V10.1 Flagship Fix: Async Code Hydration
 * Swaps broken media-sync.com placeholders with REAL API results (Freepik, Pexels, Pixabay)
 */
async function hydrateCodeAsync(code: string): Promise<string> {
  console.log('💧 [HYDRATION] Resolving Flagship assets via Real APIs...');

  const imageRegex = /https:\/\/media-sync\.com\/photo\?keyword=([a-zA-Z0-9%_-]+)/g;
  const matches = Array.from(code.matchAll(imageRegex));
  const replacements: Record<string, string> = {};

  // 1. Fetch real images in parallel
  const fetchPromises = matches.map(async (match) => {
    const fullMatch = match[0];
    const keyword = decodeURIComponent(match[1]).replace(/[_-]/g, ' ');

    try {
      // Priority: Freepik -> Pexels -> Pixabay -> Fallback
      const { searchFreepik } = await import('../media/freepik');
      const freepik = await searchFreepik(keyword, 'image');
      if (freepik && freepik.length > 0) {
        replacements[fullMatch] = freepik[0].url;
        return;
      }

      const { searchPexels, searchPixabay } = await import('../media/fallbackImages');
      const pexels = await searchPexels(keyword);
      if (pexels && pexels.length > 0) {
        replacements[fullMatch] = pexels[0];
        return;
      }

      const pixabay = await searchPixabay(keyword);
      if (pixabay && pixabay.length > 0) {
        replacements[fullMatch] = pixabay[0];
        return;
      }

      // Absolute Fallback: Internal Library
      replacements[fullMatch] = resolveImageQuery(keyword, 0);
    } catch (e) {
      console.error(`[HYDRATION] Failed for ${keyword}:`, e);
      replacements[fullMatch] = `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&q=80`;
    }
  });

  await Promise.all(fetchPromises);

  // 2. Perform replacements
  let hydrated = code;
  for (const [placeholder, realUrl] of Object.entries(replacements)) {
    hydrated = hydrated.split(placeholder).join(realUrl);
  }

  // 3. Resolve Video (Simplified for now)
  const videoRegex = /https:\/\/media-sync\.com\/video\?keyword=([a-zA-Z0-9%_-]+)/g;
  hydrated = hydrated.replace(videoRegex, (match, keyword) => {
    const cleanKeyword = decodeURIComponent(keyword).replace(/[_-]/g, ' ');
    return resolveImageQuery(cleanKeyword + " cinematic video", 0);
  });

  return hydrated;
}

export async function generateDesignSpec(context: GenerationContext): Promise<GenerationResponse> {
  const startTime = Date.now();
  console.log('🚀 [EXPERT SYSTEM V10.1] Initializing Real-Media Flagship Pipeline...');

  try {
    const agentContext: AgentContext = {
      prompt: context.prompt,
      websiteType: context.websiteType || 'Business',
      style: context.style || 'Modern',
      businessProfile: context.businessProfile
    };

    // 0. RESEARCH PHASE
    console.log('--- PHASE 0: RESEARCH & INSPIRATION ---');
    try {
      const { searchFreepik } = await import('../media/freepik');
      const designs = await searchFreepik(context.prompt, 'design');
      if (designs && designs.length > 0) {
        agentContext.designInspiration = designs;
        console.log(`   -> Found ${designs.length} inspiration points.`);
      }
    } catch (e) {
      console.warn('⚠️  Research Phase failed, proceeding with default expertise.');
    }

    // 1-3. CORE SPECS
    console.log('--- PHASE 1: STRATEGIC PLANNING ---');
    const sds = await runStrategicArchitect(agentContext);
    console.log(`   -> Strategic Spec received. Sections: ${sds.page_blueprint?.length || 0}`);

    console.log('--- PHASE 2: STRUCTURAL ARCHITECTURE ---');
    const skeleton = await runStructuralArchitect(agentContext, sds);
    console.log(`   -> Skeleton received. Components: ${skeleton.components?.length || 0}`);

    console.log('--- PHASE 3: VISUAL DESIGN DNA ---');
    const aestheticSpec = await runVisualMaster(agentContext, skeleton, sds);
    console.log('   -> Visual Spec received.');

    // 4. GRANULAR SECTION LOOP
    const sectionComponents: string[] = [];
    const sectionNames: string[] = [];
    const allImports = new Set<string>([
      "import React, { useState, useEffect, useRef } from 'react';",
      "import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';",
      "import { ArrowRight, Check, Star, Menu, X, ChevronDown, ChevronUp, Mail, Phone, MapPin, Github, Twitter, Linkedin, Search, Bell, User, Settings, LogOut, ShoppingCart, ExternalLink, Play, Pause } from 'lucide-react';"
    ]);

    if (!skeleton.components || skeleton.components.length === 0) {
      console.warn('⚠️ [AI-COMPOSER] Skeleton has NO components! Forcing fallback UI bundle...');
      skeleton.components = [{ id: "hero", type: "Hero", state: "active", blueprintMatch: "Hero" }];
    }

    console.log(`🏁 [AI-COMPOSER] Starting Build Loop for ${skeleton.components.length} sections...`);

    for (const [idx, component] of skeleton.components.entries()) {
      console.log(`\n[${idx + 1}/${skeleton.components.length}] --- BUILDING FLAGSHIP SECTION: ${component.id} ---`);

      let sectionOutput: EngineeringOutput | undefined;
      let qaResult: QAOutput = { status: 'REJECTED', issue: 'Unbuilt' };
      let attempts = 0;
      const MAX_ATTEMPTS = 3;

      const sectionFunctionName = `Section_${component.id.replace(/[^a-zA-Z0-9]/g, '_')}`;

      while (attempts <= MAX_ATTEMPTS) {
        console.log(`   -> Attempt ${attempts + 1} for ${component.id}...`);
        const feedback = attempts > 0 ? qaResult.requiredFix || qaResult.issue : undefined;
        sectionOutput = await runEngineeringLead(agentContext, aestheticSpec, sds, component.id, feedback);
        console.log(`   -> AI Response: ${sectionOutput.code.length} chars. Verifying...`);

        qaResult = await runQATester(sectionOutput.code, aestheticSpec);
        console.log(`   -> QA Verdict: ${qaResult.status} ${qaResult.status === 'REJECTED' ? '(' + qaResult.issue + ')' : ''}`);

        if (qaResult.status === 'APPROVED') {
          // FLAGSHIP HYDRATION & STITCHING:
          let rawCode = await hydrateCodeAsync(sectionOutput.code);

          // Extract and Merge Imports
          const importMatches = rawCode.match(/import .* from ['"].*['"];/g) || [];
          importMatches.forEach(imp => allImports.add(imp));

          // Clean code for assembly
          let cleanCode = rawCode
            .replace(/export default function \w+\(\)/g, `function ${sectionFunctionName}()`)
            .replace(/import .* from .*;/g, '')
            .trim();

          sectionComponents.push(cleanCode);
          sectionNames.push(sectionFunctionName);
          break;
        }

        console.warn(`🛑 [QA REJECTED] Section ${component.id}: ${qaResult.issue}.`);
        attempts++;
      }

      if (qaResult.status === 'REJECTED' && sectionOutput) {
        console.warn(`⚠️  Bypassing rejection for Section ${component.id} to ensure page completion.`);
        let rawCode = await hydrateCodeAsync(sectionOutput.code);
        let cleanCode = rawCode
          .replace(/export default function \w+\(\)/g, `function ${sectionFunctionName}()`)
          .replace(/import .* from .*;/g, '')
          .trim();
        sectionComponents.push(cleanCode);
        sectionNames.push(sectionFunctionName);
      }
    }

    // 5. FINAL ASSEMBLY (V10.2: Inlined UI Components)
    const uiLib = `
const Badge = ({ children, variant = 'primary', size = 'md', className = '' }) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200';
  const sizeClasses = { sm: 'px-2 py-1 text-xs', md: 'px-3 py-1.5 text-sm', lg: 'px-4 py-2 text-base' };
  const variantClasses = {
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-gray-200 text-gray-900',
    accent: 'bg-purple-600 text-white',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-500 text-white',
    error: 'bg-red-600 text-white',
    glass: 'bg-white/10 backdrop-blur-md text-white border border-white/20',
    outline: 'bg-transparent border-2 border-gray-300 text-gray-700',
  };
  return (
    <span className={\`\${baseClasses} \${sizeClasses[size]} \${variantClasses[variant]} \${className}\`}>
      {children}
    </span>
  );
};
    `.trim();

    const finalCode = `
${Array.from(allImports).join('\n')}

${uiLib}

${sectionComponents.join('\n\n')}

export default function GeneratedPage() {
  console.log('🏗️ [CLIENT] Mounting Flagship with ${sectionNames.length} sections');
  return (
    <div className="min-h-screen bg-white overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      ${sectionNames.map(name => `<${name} />`).join('\n      ')}
    </div>
  );
}
    `.trim();

    console.log(`✅ [AI-COMPOSER] Assembly Complete: ${sectionNames.length} internal flagship sections stitched.`);

    const variant: DesignSpec = {
      id: `studio-v10.2-${Date.now()}`,
      title: context.businessProfile?.businessName || sds.coreIdentity.brandVoice + ' Flagship',
      websiteType: context.websiteType,
      style: context.style,
      palette: {
        primary: sds.visualSystem.colorRule.primary,
        secondary: sds.visualSystem.colorRule.secondary,
        accent: sds.visualSystem.colorRule.accent,
        background: '#ffffff',
        surface: '#f3f4f6',
        text: '#111827',
        mutedText: '#6b7280'
      },
      sections: [
        {
          id: 'flagship-root',
          type: 'hero',
          layoutPattern: 'studio-system',
          background: { kind: 'solid', config: {} },
          content: {
            heading: 'V10.0 Flagship Page',
            isRawCode: true,
            code: finalCode
          }
        }
      ],
      designRationale: `V10.0 Flagship Studio Build. Nuanced 6-10 Section Assembly. Code Hydration Active.`
    };

    return {
      variants: [variant],
      debug: {
        latency: Date.now() - startTime,
        sections: sectionNames.length
      }
    };

  } catch (e: any) {
    console.error("❌[AI-COMPOSER] Pipeline Failure:", e);
    throw new Error(`Flagship Pipeline Failed: ${e.message || 'Unknown internal error'}`);
  }
}
