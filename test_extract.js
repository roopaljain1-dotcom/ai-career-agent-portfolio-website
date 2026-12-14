const fs = require('fs');

// Mock window and document
global.window = {};
const dummyElem = { appendChild: () => {}, classList: { add: () => {} }, scrollHeight: 0, scrollTop: 0 };
global.document = {
  getElementById: () => dummyElem,
  createElement: () => dummyElem
};
const { KNOWLEDGE_BASE } = require('./js/knowledge-base.js');
global.KNOWLEDGE_BASE = KNOWLEDGE_BASE;

// Read agent-engine.js
const code = fs.readFileSync('./js/agent-engine.js', 'utf8');

// Evaluate class
const script = new Function('KNOWLEDGE_BASE', code + '; return CareerAgentEngine;')(KNOWLEDGE_BASE);
const engine = new script();

const testJD = `What will you bring
You bring 10+ years of enterprise product management experience shipping scalable SaaS solutions.
You have deep domain expertise in Source-to-Pay and ERP workflows with an AI transformation vision.
You demonstrate strong leadership taking AI and agentic automation products from concept to scaled production.

Preferred Qualifications
- Experience leading cross-functional teams across Finance and Engineering.
- Experience with Workday or SAP integration architectures.

Benefits
- Comprehensive health insurance (medical, dental, vision)
- 401(k) employer matching up to 5%
- Generous paid time off and parental leave`;

const lines = testJD.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
for (const line of lines) {
  const isBullet = /^[\u2022\u2023\u25E6\u2043\u2219\*\-\–\—]/.test(line) || /^\d+[\.\)]\s+/.test(line);
  console.log('LINE:', line);
  if (!isBullet) {
    const sentences = line.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(s => s.trim()).filter(s => s.length >= 25);
    console.log(' -> Sentences:', sentences);
  }
}

const extracted = engine.extractRequirementsFromJD(testJD);
console.log('\nEXTRACTED (' + (extracted ? extracted.length : 0) + ' items):');
if (extracted) {
  extracted.forEach(r => console.log(r.id, r.category, ':', r.requirement));
}
