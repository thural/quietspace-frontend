/**
 * EventBus adoption audit script.
 *
 * Scans src/ for coupling anti-patterns and prints an adoption report.
 * Run with: node test/utils/verifyEventBusAdoption.js
 */
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../');
const src = resolve(root, 'src');

const run = (cmd) => {
  try {
    return execSync(cmd, { cwd: root, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
};

const emitCount = parseInt(run(`grep -rn "emit(EVENT" ${src} --include="*.js" | wc -l`), 10) || 0;
const onCount = parseInt(run(`grep -rn "on(EVENT\\|once(EVENT" ${src} --include="*.js" | wc -l`), 10) || 0;
const handleXCount = parseInt(run(`grep -rnE "(handleLike|handleDislike|handleDelete|handleReply|toggleForm|toggleEditForm|onDelete)\\s*[:=]" ${src}/components --include="*.js" | wc -l`), 10) || 0;
const popStateCount = parseInt(run(`grep -rn "new PopStateEvent" ${src} --include="*.js" | wc -l`), 10) || 0;
const storeImports = parseInt(run(`grep -rn "store/zustand" ${src}/components --include="*.js" | wc -l`), 10) || 0;

console.log('EventBus Adoption Report:');
console.log(`  Emitters:              ${emitCount}`);
console.log(`  Subscribers:           ${onCount}`);
console.log(`  handleX callback props: ${handleXCount}`);
console.log(`  PopStateEvent dispatches: ${popStateCount}`);
console.log(`  Direct store imports (outside store): ${storeImports}`);

const adoption = Math.min(100, Math.round((onCount / Math.max(1, emitCount)) * 100));
console.log(`  Adoption rate:         ${adoption}%`);
