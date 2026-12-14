const { execSync } = require('child_process');

function testHook(payload) {
  try {
    execSync('node .claude/hooks/guard-gdrive-sheets-delete.cjs', {
      input: JSON.stringify(payload),
      stdio: ['pipe', 'pipe', 'pipe']
    });
    return 0;
  } catch (err) {
    return err.status;
  }
}

const safeCode = testHook({ path: 'index.html', content: '<div>Hello World</div>' });
const driveDeleteCode = testHook({ code: 'DriveApp.getFileById("abc").setTrashed(true)' });
const sheetClearCode = testHook({ code: 'sheet.clear()' });
const sheetDeleteRowCode = testHook({ code: 'sheet.deleteRow(5)' });

console.log('Safe payload code (expect 0):', safeCode);
console.log('Drive delete code (expect 2):', driveDeleteCode);
console.log('Sheet clear code (expect 2):', sheetClearCode);
console.log('Sheet deleteRow code (expect 2):', sheetDeleteRowCode);

if (safeCode === 0 && driveDeleteCode === 2 && sheetClearCode === 2 && sheetDeleteRowCode === 2) {
  console.log('ALL GUARDRAIL TESTS PASSED!');
} else {
  console.error('TEST FAILED!');
  process.exit(1);
}
