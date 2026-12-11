import { existsSync, renameSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const exportDirectory = join(projectRoot, 'out');
const distDirectory = join(projectRoot, 'dist');

if (!existsSync(exportDirectory)) {
  throw new Error(`Static export output was not found: ${exportDirectory}`);
}

rmSync(distDirectory, { recursive: true, force: true });
renameSync(exportDirectory, distDirectory);
console.log(`Static site exported to ${distDirectory}`);
