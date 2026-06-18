// Usage: node scripts/generate-test-from-prompt.js "your prompt here"
//
// Called by .github/workflows/ai-test-runner.yml with the prompt
// the user typed into the GitHub Actions "Run workflow" input box.

const fs = require('fs');
const path = require('path');

const prompt = process.argv[2];

if (!prompt) {
  console.error('No prompt provided.');
  process.exit(1);
}

async function generateTest(userPrompt) {
  // TODO: plug your AI generation logic in here.
  //
  // Suggested approach: send the model
  //   1) userPrompt (what the user typed)
  //   2) core/types.ts (the ProjectConfig contract)
  //   3) tests/qsc/login.spec.ts (a working example, so the model
  //      matches your existing style/structure)
  // and ask it to return ONLY the TypeScript test file content.
  //
  // Example call (Anthropic API):
  //
  // const response = await fetch('https://api.anthropic.com/v1/messages', {
  //   method: 'POST',
  //   headers: {
  //     'x-api-key': process.env.ANTHROPIC_API_KEY,
  //     'anthropic-version': '2023-06-01',
  //     'content-type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     model: 'claude-sonnet-4-6',
  //     max_tokens: 1024,
  //     messages: [{
  //       role: 'user',
  //       content: `Write a Playwright TypeScript test for: ${userPrompt}.
  //                  Follow the same structure as this example: ...
  //                  Return ONLY the code, no explanation.`,
  //     }],
  //   }),
  // });
  // const data = await response.json();
  // return data.content[0].text;

  throw new Error('generateTest() is not implemented yet — add your AI call above.');
}

async function main() {
  const testCode = await generateTest(prompt);

  const outDir = path.join(__dirname, '..', 'tests', 'generated');
  fs.mkdirSync(outDir, { recursive: true });

  const fileName = `generated-${Date.now()}.spec.ts`;
  fs.writeFileSync(path.join(outDir, fileName), testCode);

  console.log(`Generated: tests/generated/${fileName}`);
}

main();
