#!/usr/bin/env node
/**
 * Stop Hook: Run tests before finishing
 * Runs right before Claude concludes its turn.
 * Exits with code 2 if any test fails, prompting Claude to fix the issue.
 * Exits with code 0 when all tests pass.
 */
const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const errors = [];

// 1. Verify input data integrity (Must exist and remain intact)
const requiredInputPaths = [
  'About me/Meta Roopal_Jain_Resume.docx.pdf',
  'About me/meta work part 1.txt',
  'About me/Meta manager review part1.txt',
  'About me/Meta manager review part 2.txt',
  'About me/linkedin recommedations',
  'JDs/JD1',
  'recruiter guidelines/resume writing tips.md',
  'coach guidelines'
];

for (const relPath of requiredInputPaths) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required input data file or directory: ${relPath}`);
  }
}

// 2. Verify deny rules are properly configured in settings.json
const settingsPath = path.join(rootDir, '.claude', 'settings.json');
if (!fs.existsSync(settingsPath)) {
  errors.push('Missing .claude/settings.json');
} else {
  try {
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    const denyRules = settings?.permissions?.deny || [];
    const expectedRules = [
      'Edit(About me/**)',
      'Edit(JDs/**)',
      'Edit(recruiter guidelines/**)',
      'Edit(coach guidelines/**)'
    ];
    for (const rule of expectedRules) {
      if (!denyRules.includes(rule)) {
        errors.push(`settings.json missing deny rule: "${rule}"`);
      }
    }
  } catch (err) {
    errors.push(`Failed to parse .claude/settings.json: ${err.message}`);
  }
}

// 3. Verify subagent configuration exists
const agentPath = path.join(rootDir, '.claude', 'agents', 'evidence-retriever.md');
if (!fs.existsSync(agentPath)) {
  errors.push('Missing subagent definition: .claude/agents/evidence-retriever.md');
}

// Output results
if (errors.length > 0) {
  process.stderr.write(
    `[GUARDRAIL TRIGGERED - Stop Hook Test Failures]\n` +
    `The turn cannot be concluded because the following verification tests failed:\n` +
    errors.map(e => ` - ${e}`).join('\n') + '\n' +
    `Please address these test failures before concluding.\n`
  );
  process.exit(2);
}

process.stdout.write('[Stop Hook]: All pre-finish verification tests passed.\n');
process.exit(0);
