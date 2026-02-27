import { planWebsite } from './lib/agent/planner';
import { generateSectionCode } from './lib/agent/coder';

async function verifyAgents() {
    console.log('🧪 Starting Agent Verification...');

    const context = {
        prompt: "I want a modern SaaS landing page for a coffee subscription service called 'BeanBox'.",
        websiteType: "landing-page",
        style: "modern",
        businessProfile: {
            goal: "Get subscriptions",
            businessName: "BeanBox"
        }
    };

    try {
        // 1. Test Planner
        console.log('\n🧠 Testing Planner...');
        const plan = await planWebsite(context);
        console.log('✅ Planner Output:', JSON.stringify(plan, null, 2));

        if (!plan.structure || plan.structure.length === 0) {
            throw new Error('Planner returned empty structure');
        }

        // 2. Test Coder (on first section)
        const firstSection = plan.structure[0];
        console.log(`\n👨‍💻 Testing Coder for section: ${firstSection.type}...`);

        const code = await generateSectionCode(
            firstSection.type,
            firstSection.requirements,
            context,
            plan.palette
        );

        console.log('✅ Coder Output Length:', code.length);
        console.log('✅ Snippet:', code.substring(0, 200));

        if (!code.includes('export default function')) {
            console.warn('⚠️ Warning: Coder output might not be a valid component function.');
        }

    } catch (error) {
        console.error('❌ Verification Failed:', error);
        process.exit(1);
    }
}

verifyAgents();
