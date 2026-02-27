
import { generateDesignSpec } from '../lib/generation/ai-composer';
import fs from 'fs';
import path from 'path';

// Load .env manually
try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
        const envFile = fs.readFileSync(envPath, 'utf8');
        envFile.split('\n').forEach(line => {
            const [key, value] = line.split('=');
            if (key && value) {
                process.env[key.trim()] = value.trim();
            }
        });
    } else {
        console.warn('⚠️ .env file not found at:', envPath);
    }
} catch (e) {
    console.warn('⚠️ Could not load .env file:', e);
}

async function test() {
    console.log('🧪 Testing AI Generation...');

    if (!process.env.OPENAI_API_KEY) {
        console.error('❌ NO API KEY FOUND in process.env');
        console.log('   (Make sure .env exists and has OPENAI_API_KEY)');
        process.exit(1);
    } else {
        console.log('✅ API Key found (masked):', process.env.OPENAI_API_KEY.substring(0, 8) + '...');
    }

    try {
        const spec = await generateDesignSpec({
            prompt: 'A portfolio for a photographer',
            websiteType: 'portfolio',
            style: 'minimal',
            sections: ['hero', 'portfolio', 'contact']
        });

        console.log('✅ Success! Generated DesignSpec:');
        console.log('   Functions:', spec.variants[0].sections.length);
        console.log('   First Section ID:', spec.variants[0].sections[0]?.id);

    } catch (e) {
        console.error('❌ FAILED with Error:');
        console.log(JSON.stringify(e, null, 2));
        if (e instanceof Error) console.error(e.stack);
    }
}

test();
