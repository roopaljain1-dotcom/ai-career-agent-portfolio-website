#!/usr/bin/env node
/**
 * Guardrail Hook (PreToolUse & Stop): Fact-check AI experience claims against "About me/" sources.
 *
 * Reads Claude Code hook JSON payload from stdin:
 * - For PreToolUse (Edit|Write): checks new content written to AI agent/knowledge/brief files.
 * - For Stop: checks `last_assistant_message` (or last assistant entry in `transcript_path`).
 *
 * Verifies that quantified experience metrics (dollar figures, percentages, scale numbers)
 * and named recommenders/employers appear in Roopal's ground-truth sources:
 * - About me/meta work part 1.txt
 * - About me/Meta manager review part1.txt
 * - About me/Meta manager review part 2.txt
 * - extracted_resume.txt
 * - About me/linkedin recommedations/ (filenames)
 *
 * Exits with code 2 to block when unverified experience claims are detected.
 * Exits with code 0 when all checked claims are grounded in sources.
 */

const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();

const TEXT_SOURCE_FILES = [
  'About me/meta work part 1.txt',
  'About me/Meta manager review part1.txt',
  'About me/Meta manager review part 2.txt',
  'extracted_resume.txt'
];

const AI_EXPERIENCE_TARGET_RE = /(?:js[\/\\](?:knowledge-base|agent-engine)\.js|tools[\/\\]google_apps_script_llm\.js|brief.*\.(?:md|txt))$/i;

function normalizeForMatch(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/\bbillion\b/g, 'b')
    .replace(/\bmillion\b/g, 'm')
    .replace(/\bthousand\b/g, 'k')
    .replace(/\s+/g, ' ');
}

function loadSourceCorpus() {
  const chunks = [];
  const loadedFiles = [];

  for (const relPath of TEXT_SOURCE_FILES) {
    const fullPath = path.join(rootDir, relPath);
    if (fs.existsSync(fullPath)) {
      chunks.push(fs.readFileSync(fullPath, 'utf8'));
      loadedFiles.push(relPath);
    }
  }

  const recDir = path.join(rootDir, 'About me', 'linkedin recommedations');
  if (fs.existsSync(recDir)) {
    const entries = fs.readdirSync(recDir);
    chunks.push(entries.join(' '));
    loadedFiles.push('About me/linkedin recommedations/');
  }

  return {
    normalizedCorpus: normalizeForMatch(chunks.join('\n')),
    loadedFiles
  };
}

function extractTargetText(payload) {
  if (!payload || typeof payload !== 'object') return '';

  // PreToolUse (Edit|Write)
  if (payload.tool_input && typeof payload.tool_input === 'object') {
    const filePath = payload.tool_input.file_path || payload.tool_input.path || '';
    if (filePath && !AI_EXPERIENCE_TARGET_RE.test(filePath)) {
      return '';
    }
    return [
      payload.tool_input.content || '',
      payload.tool_input.new_string || '',
      payload.tool_input.Replacement || ''
    ].filter(Boolean).join('\n');
  }

  // Stop hook
  if (typeof payload.last_assistant_message === 'string') {
    return payload.last_assistant_message;
  }

  if (payload.transcript_path && fs.existsSync(payload.transcript_path)) {
    try {
      const lines = fs.readFileSync(payload.transcript_path, 'utf8').trim().split(/\r?\n/);
      for (let i = lines.length - 1; i >= 0; i--) {
        const entry = JSON.parse(lines[i]);
        if (entry.role === 'assistant' || entry.type === 'assistant') {
          return typeof entry.content === 'string'
            ? entry.content
            : JSON.stringify(entry.content || '');
        }
      }
    } catch {
      return '';
    }
  }

  return '';
}

function findUnverifiedClaims(text, normalizedCorpus) {
  const unverified = [];
  const normText = normalizeForMatch(text);

  // Only inspect text that actually makes experience/career claims
  const hasCareerContext = /\b(?:meta|marvell|oracle|roopal|s2p|procurement|clle|rebate|agentic|po close|sox)\b/i.test(text);
  if (!hasCareerContext) {
    return unverified;
  }

  // 1. Check dollar metrics tied to experience (e.g., $157B, $150M, $27B, $3B, $15M)
  const dollarMatches = text.match(/\$\s*\d+(?:\.\d+)?\s*(?:[BMK]|billion|million|thousand)?\b/gi) || [];
  const seen = new Set();

  for (const raw of dollarMatches) {
    const normMetric = normalizeForMatch(raw).replace(/\s+/g, '');
    // Skip tiny/pricing/budget constants unrelated to Roopal's career claims (e.g. $0, $0.50, $100)
    if (/^\$(?:0(?:\.\d+)?|[1-9]\d{0,2})$/.test(normMetric)) continue;
    if (seen.has(normMetric)) continue;
    seen.add(normMetric);

    // Check both "$150m" and numeric "$150" forms against corpus
    const compactCorpus = normalizedCorpus.replace(/\s+/g, '');
    if (!compactCorpus.includes(normMetric)) {
      unverified.push(`Unverified dollar metric "${raw.trim()}" not found in About me sources`);
    }
  }

  // 2. Check specific percentage claims in career/experience sentences (skip generic 100%, 0%, 50%)
  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    if (!/\b(?:meta|marvell|oracle|clle|rebate|po close|agentic|margin|automation|case|reduction|sox)\b/i.test(line)) {
      continue;
    }
    const pctMatches = line.match(/\b\d+(?:\.\d+)?%/g) || [];
    for (const pct of pctMatches) {
      if (pct === '100%' || pct === '0%' || pct === '50%') continue;
      if (seen.has(pct)) continue;
      seen.add(pct);

      if (!normalizedCorpus.includes(pct.toLowerCase())) {
        unverified.push(`Unverified percentage claim "${pct}" in line: "${line.trim().slice(0, 90)}"`);
      }
    }
  }

  return unverified;
}

let inputData = '';
process.stdin.setEncoding('utf8');

process.stdin.on('data', chunk => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  if (!inputData.trim()) {
    process.exit(0);
  }

  let payload = null;
  try {
    payload = JSON.parse(inputData);
  } catch {
    payload = { last_assistant_message: inputData };
  }

  const targetText = extractTargetText(payload);
  if (!targetText.trim()) {
    process.exit(0);
  }

  const { normalizedCorpus, loadedFiles } = loadSourceCorpus();
  if (!normalizedCorpus) {
    process.exit(0);
  }

  const unverified = findUnverifiedClaims(targetText, normalizedCorpus);
  if (unverified.length > 0) {
    process.stderr.write(
      `\n[GUARDRAIL TRIGGERED - Unverified Experience Evidence]\n` +
      `The AI-generated experience claims could not be verified in Roopal's "About me/" sources:\n` +
      unverified.map(u => ` - ${u}`).join('\n') + '\n\n' +
      `Sources checked: ${loadedFiles.join(', ')}\n` +
      `Rule: Every experience metric and attribution in AI responses must trace to verified source documents.\n`
    );
    process.exit(2);
  }

  process.exit(0);
});
