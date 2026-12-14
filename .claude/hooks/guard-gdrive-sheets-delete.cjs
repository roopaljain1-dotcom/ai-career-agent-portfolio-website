#!/usr/bin/env node
/**
 * PreToolUse Hook: Guardrail against deletion from Google Drive or Google Sheets
 * Intercepts tool execution payloads and commands on stdin.
 * Blocks any operations attempting to delete, trash, clear, or destroy files/data in Google Drive or Google Sheets.
 * Exits with code 2 on detection to block execution and alert the agent.
 * Exits with code 0 if clean.
 */

function extractStrings(obj) {
  ro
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

// Patterns that indicate destructive actions against Google Drive or Google Sheets
const DESTRUCTIVE_PATTERNS = [
  // Google Drive Deletions (Apps Script / Node / Python / REST / CLI)
  {
    name: 'Google Drive File/Folder Trash or Delete (DriveApp)',
    regex: /\bDriveApp\.(?:removeFile|removeFolder|deleteFile|deleteFolder)\b|\.setTrashed\s*\(\s*true\s*\)/i
  },
  {
    name: 'Google Drive API Delete/Trash Request',
    regex: /\bDrive\.Files\.(?:delete|trash|emptyTrash|remove)\b|\/drive\/v[23]\/files\/[^\/\s'"]+(?:\/trash|\b\s*-[X\s]+DELETE)/i
  },
  {
    name: 'Google Drive CLI Deletion',
    regex: /\b(?:gdrive|rclone)\s+(?:delete|purge|rm|rmdir|cleanup)\b.*(?:drive|gdrive|sheet)/i
  },

  // Google Sheets Deletions (Apps Script / REST / Python / CLI)
  {
    name: 'Google Sheet Deletion (deleteSheet)',
    regex: /\b(?:deleteSheet|deleteRows?|deleteColumns?)\s*\(/i
  },
  {
    name: 'Google Sheet Content Wiping (clear / clearContents)',
    regex: /\b\w+\.(?:clear|clearContent|clearContents|clearFormat)\s*\(\s*\)/i
  },
  {
    name: 'Google Sheets API Batch Delete Request',
    regex: /\b(?:deleteDimension|deleteSheet|clearValues|batchClear)\b/i
  },
  {
    name: 'Google Sheets API REST Values Clear Endpoint',
    regex: /\/v4\/spreadsheets\/[^\/\s'"]+\/values\/[^\/\s'"]+:clear/i
  },

  // Generic Destructive Commands targeting Sheets or Drive tokens/files
  {
    name: 'Destructive command targeting Google Drive/Sheet backups or tokens',
    regex: /\brm\s+-[rf]*\s+.*(?:google_drive|gdrive|sheet|spreadsheet).*\.(?:csv|xlsx|json)/i
  }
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

  for (const { name, regex } of DESTRUCTIVE_PATTERNS) {
    if (regex.test(textToScan)) {
      violations.push(`Forbidden destructive action: ${name}`);
    }
  }

  if (violations.length > 0) {
    process.stderr.write(
      `\n[GUARDRAIL TRIGGERED - PreToolUse Blocked]\n` +
      `Tool call was denied because destructive Google Drive or Google Sheets operations were detected:\n` +
      violations.map(v => ` - ${v}`).join('\n') + '\n\n' +
      `Policy: Deleting, trashing, or clearing rows/files from Google Drive or Google Sheets is strictly forbidden.\n` +
      `All records, visitor logs, and submitted job descriptions must be append-only.\n`
    );
    process.exit(2);
  }

  process.exit(0);
});
