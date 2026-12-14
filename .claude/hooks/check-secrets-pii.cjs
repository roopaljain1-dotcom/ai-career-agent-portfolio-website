#!/usr/bin/env node
/**
 * PreToolUse Hook: Never write secrets or PII
 * Intercepts tool execution arguments on stdin.
 * Exits with code 2 on detection to block the tool call and alert Claude.
 * Exits with code 0 if clean.
 */
function extractStrings(obj) {
  let strings = [];
  if (typeof obj === 'string') {
    strings.push(obj);
  } else if (Array.isArray(obj)) {
    for (const item of obj) strings.push(...extractStrings(item));
  } else if (obj !== null && typeof obj === 'object') {
    for (const key of Object.keys(obj)) {
      strings.push(...extractStrings(obj[key]));
    }
  }
  return strings;
}

const SECRET_PATTERNS = [
  { name: 'Private Key', regex: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/ },
  { name: 'OpenAI/Anthropic API Key', regex: /\b(?:sk-[a-zA-Z0-9_-]{20,}|sk-ant-[a-zA-Z0-9_-]{20,})\b/ },
  { name: 'AWS Access Key', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub Personal Access Token', regex: /\bgh[pousr]_[A-Za-z0-9_]{36,}\b/ },
  { name: 'Google OAuth Token', regex: /\bya29\.[a-zA-Z0-9_-]{50,}\b/ },
  { name: 'Generic Password/API Secret Assignment', regex: /\b(?:api_key|apikey|secret_key|client_secret|password|passwd)\s*[:=]\s*["'][a-zA-Z0-9_\-+=@#$%^&*!]{8,}["']/i }
];

const PII_PATTERNS = [
  { name: 'US Social Security Number', regex: /\b(?!000|666|9\d{2})\d{3}-(?!00)\d{2}-(?!0000)\d{4}\b/ },
  { name: 'Credit Card Number', regex: /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|6(?:011|5[0-9]{2})[0-9]{12}|(?:2131|1800|35\d{3})\d{11})\b/ }
];

let inputData = '';
process.stdin.setEncoding('utf8');

process.stdin.on('data', chunk => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  if (!inputData.trim()) {
    process.exit(0);
  }

  let textToScan = inputData;
  try {
    const json = JSON.parse(inputData);
    textToScan = extractStrings(json).join('\n');
  } catch {
    // If raw text
  }

  const violations = [];

  for (const { name, regex } of SECRET_PATTERNS) {
    if (regex.test(textToScan)) {
      violations.push(`Secret detected: ${name}`);
    }
  }

  for (const { name, regex } of PII_PATTERNS) {
    if (regex.test(textToScan)) {
      violations.push(`PII detected: ${name}`);
    }
  }

  if (violations.length > 0) {
    process.stderr.write(
      `[GUARDRAIL TRIGGERED - PreToolUse Blocked]\n` +
      `Tool call was denied because sensitive data was detected in the payload:\n` +
      violations.map(v => ` - ${v}`).join('\n') + '\n' +
      `Rule: Never write secrets or PII to files or external tools.\n`
    );
    process.exit(2);
  }

  process.exit(0);
});
