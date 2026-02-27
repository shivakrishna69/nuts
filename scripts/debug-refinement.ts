
import { runRefinementAuditor } from '../lib/agent/expert-agents';
// Add dotenv to ensure env vars are loaded
import * as dotenv from 'dotenv';
dotenv.config();

async function main() {
    console.log("🧪 Testing Refinement Auditor...");

    const oldCode = `
    export default function Hero() {
      return (
        <section className="bg-white p-20">
          <h1 className="text-6xl font-bold">Hello World</h1>
          <p className="text-xl mt-4">This is a great website.</p>
        </section>
      );
    }
  `;

    // Scenario 1: Valid Refinement (Change text)
    const validNewCode = `
    export default function Hero() {
      return (
        <section className="bg-white p-20">
          <h1 className="text-6xl font-bold text-blue-600">Hello Universe</h1>
          <p className="text-xl mt-4">This is a an amazing website.</p>
        </section>
      );
    }
  `;

    // Scenario 2: Hallucination (Code shrinks too much)
    const invalidShortCode = `
    export default function Hero() {
      return <div />;
    }
  `;

    // Scenario 3: Broken Layout (Simulated bad change)
    const brokenCode = `
    import Something from 'nowhere';
    export default function Hero() {
      return (
         // Removed all classes
        <section>
          <h1>Hello</h1>
        </section>
      );
    }
  `;

    console.log("\n--- SCENARIO 1: Valid Change ---");
    const result1 = await runRefinementAuditor(oldCode, validNewCode);
    console.log("Result:", result1);

    console.log("\n--- SCENARIO 2: Short Code (Should Fail Length Check) ---");
    const result2 = await runRefinementAuditor(oldCode, invalidShortCode);
    console.log("Result:", result2);

    console.log("\n--- SCENARIO 3: Bad/Broken Code (Should Fail LLM Check) ---");
    const result3 = await runRefinementAuditor(oldCode, brokenCode);
    console.log("Result:", result3);
}

main().catch(console.error);
